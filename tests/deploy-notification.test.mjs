import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";

const workflow = readFileSync(
  new URL("../.github/workflows/deploy-website.yml", import.meta.url),
  "utf8"
);
const command = workflow
  .split("      - name: Publish the content revision\n")[1]
  .split("        run: |\n")[1];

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
