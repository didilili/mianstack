import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";

const workflow = readFileSync(
  new URL("../.github/workflows/deploy-website.yml", import.meta.url),
  "utf8"
);
const command = workflow
  .split("      - name: Publish the content revision\n")[1]
  .split("        run: |\n")[1];

test("only pushes to the production main branch require the website check", () => {
  const hook = fileURLToPath(new URL("../.husky/pre-push", import.meta.url));
  const sha = "a".repeat(40);
  const push = (remote, branch = "refs/heads/main", ref = "HEAD") =>
    spawnSync("sh", [hook, "origin", remote], {
      input: `${ref} ${sha} ${branch} ${"b".repeat(40)}\n`,
      env: { PATH: process.env.PATH, MIANSTACK_WEB_DIR: "/dev/null" },
      encoding: "utf8"
    });
  const production = "git@github.com:didilili/mianstack.git";
  assert.equal(push(production, "refs/heads/topic").status, 0);
  assert.equal(push(production, "refs/tags/v1").status, 0);
  assert.equal(push(production, "refs/heads/main", "(delete)").status, 0);
  assert.equal(push("git@github.com:fork/mianstack.git").status, 0);
  for (const remote of [production, "https://github.com/didilili/mianstack"]) {
    const result = push(remote);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /MIANSTACK_WEB_DIR/);
  }
});

test("notification uses the old payload by default and only labels opted-in dispatches", () => {
  const sha = "a".repeat(40);
  for (const [enabled, event, attempt, label] of [
    ["", "push", "1", null],
    ["false", "workflow_dispatch", "1", null],
    ["true", "push", "1", "content-push"],
    ["true", "push", "2", "content-retry"],
    ["true", "workflow_dispatch", "1", "content-manual"]
  ]) {
    const run = spawnSync("bash", ["-e", "-c", 'gh() { echo "$*" >&2; }\n' + command], {
      encoding: "utf8",
      env: {
        GH_TOKEN: "fixture",
        GITHUB_REPOSITORY_OWNER: "owner",
        GITHUB_SHA: sha,
        SEND_SOURCE: enabled,
        GITHUB_EVENT_NAME: event,
        GITHUB_RUN_ATTEMPT: attempt
      }
    });
    assert.equal(run.status, 0, run.stderr);
    assert.equal(
      run.stderr.trim(),
      `workflow run deploy.yml --repo owner/mianstack-web --ref main -f content_ref=${sha}` +
        (label ? " -f release_source=" + label : "")
    );
  }
});

test("validate each published SHA once and keep credentials out of validation", () => {
  const checks = readFileSync(
    new URL("../.github/workflows/check-content.yml", import.meta.url),
    "utf8"
  );
  assert.match(checks, /pull_request:/);
  assert.match(checks, /workflow_call:/);
  assert.doesNotMatch(checks, /\n  push:|secrets\./);
  assert.equal(checks.match(/npm run validate/g)?.length, 1);
  assert.match(checks, /npm run format:check .*--cache-strategy content/);
  assert.ok(checks.includes("--cache-location node_modules/.cache/content-check"));
  assert.match(checks, /git grep/);
  assert.match(workflow, /push:\s+branches: \[main\]/);
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /check:\s+uses: \.\/.github\/workflows\/check-content.yml/);
  assert.match(
    workflow,
    /dispatch:\s+needs: check\s+if: github.repository == 'didilili\/mianstack' && github.ref == 'refs\/heads\/main'/
  );
  assert.doesNotMatch(workflow, /npm (ci|run validate)|checkout@|secrets: inherit/);
  assert.ok(workflow.indexOf("MIANSTACK_WEB_ACTIONS_TOKEN") > workflow.indexOf("dispatch:"));
});
