import assert from "node:assert/strict";
import test from "node:test";
import { selectAnswer } from "../scripts/answer-scope.mjs";
const env = {
  GITHUB_REPOSITORY: "didilili/mianstack",
  GITHUB_EVENT_NAME: "push",
  GITHUB_REF: "refs/heads/main",
  GITHUB_RUN_ATTEMPT: "1",
  GITHUB_SHA: "b".repeat(40),
  BEFORE: "a".repeat(40)
};
const run = {
  event: "push",
  run_attempt: 1,
  status: "completed",
  conclusion: "success",
  head_branch: "main",
  head_sha: env.BEFORE,
  path: ".github/workflows/deploy-website.yml",
  repository: { full_name: env.GITHUB_REPOSITORY },
  head_repository: { full_name: env.GITHUB_REPOSITORY },
  created_at: "2026-12-22T12:04:05Z"
};
const file = "questions/Q-0001.md";
const data = "---\n{}\n---\n";
const cmds = {
  "rev-parse": env.GITHUB_SHA,
  show: env.BEFORE,
  status: "",
  diff: "M\t" + file,
  "ls-tree": "100644 blob " + env.BEFORE,
  "ls-files": "tests/prepare-commit.test.mjs\0tests/other.test.mjs\0"
};
function scope(args = {}, receipt = {}, change = {}, md = data + "new") {
  return selectAnswer(
    { ...env, ...args },
    (command, option) =>
      command === "show" && option !== "-s" ? data + "prior" : { ...cmds, ...change }[command],
    (p) =>
      p === file
        ? md
        : p === ".node-version"
          ? process.versions.node
          : JSON.stringify({
              scripts: { test: "node --test", validate: "npm test && npm run check:indexes" }
            }),
    [{ ...run, ...receipt }],
    new Date("2026-12-22T13:00:00Z")
  );
}
test("only a clean direct child changing one body after a green main push qualifies", () => {
  assert.equal(scope(), file);
  for (const d of [
    { GITHUB_RUN_ATTEMPT: "2" },
    { GITHUB_EVENT_NAME: "pull_request" },
    { GITHUB_REF: "refs/heads/dev" },
    { GITHUB_REPOSITORY: "other/mianstack" },
    { BEFORE: "" }
  ])
    assert.equal(scope(d), undefined);
  for (const d of [
    { created_at: "2026-12-21" },
    { head_branch: "other" },
    { head_sha: env.GITHUB_SHA },
    { head_repository: null },
    { status: "queued" },
    { conclusion: "failure" },
    { run_attempt: 2 },
    { path: "other" }
  ])
    assert.equal(scope({}, d), undefined);
  for (const d of [
    { show: env.BEFORE + " " + env.GITHUB_SHA },
    { status: "M dirty" },
    { diff: "A\t" + file },
    { diff: cmds.diff + "\nM\tscripts/other.mjs" },
    { "ls-tree": "120000 blob a" },
    { "ls-files": cmds["ls-files"] + "test/hidden.js\0" }
  ])
    assert.equal(scope({}, {}, d), undefined);
  assert.equal(scope({}, {}, {}, "---\nchanged\n---\nbody"), undefined);
});
