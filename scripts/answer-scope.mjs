// Only a single changed Markdown body can reuse the preceding green main run.
// The check job still executes every real-content test and regenerates every index in check mode.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function selectAnswer(e, git, read, runs, now = new Date()) {
  if (
    e.GITHUB_EVENT_NAME !== "push" ||
    e.GITHUB_RUN_ATTEMPT !== "1" ||
    e.GITHUB_REPOSITORY !== "didilili/mianstack" ||
    e.GITHUB_REF !== "refs/heads/main" ||
    ![e.BEFORE, e.GITHUB_SHA].every((x) => /^[0-9a-f]{40}$/.test(x))
  )
    return;
  const old = e.BEFORE;
  if (
    git("rev-parse", "HEAD") !== e.GITHUB_SHA ||
    git("show", "-s", "--format=%P", "HEAD") !== old ||
    git("status", "--porcelain", "--untracked-files=all") !== ""
  )
    return;
  const diff = /^M\t(questions\/Q-\d{4,12}\.md)$/.exec(
    git("diff", "--no-renames", "--name-status", old, "HEAD")
  );
  if (!diff) return;
  const path = diff[1];
  if (![old, "HEAD"].every((rev) => git("ls-tree", rev, "--", path).startsWith("100644 blob ")))
    return;
  if (read(".node-version").trim() !== process.versions.node) return;
  const front = /^---\n[\s\S]*?\n---\n/;
  const current = read(path),
    before = git("show", old + ":" + path);
  if (!current.match(front) || current.match(front)[0] !== before.match(front)?.[0]) return;
  // Fall back on any change to test discovery conventions.
  const scripts = JSON.parse(read("package.json")).scripts;
  if (scripts.test !== "node --test" || scripts.validate !== "npm test && npm run check:indexes")
    return;
  const tests = git("ls-files", "-z")
    .split("\0")
    .filter(
      (p) =>
        /\.[cm]?[jt]sx?$/.test(p) &&
        (/(^|\/)(test|tests)\//.test(p) || /(^|\/|[._-])test([._-]|$)/.test(p.split("/").at(-1)))
    );
  if (
    !tests.includes("tests/prepare-commit.test.mjs") ||
    tests.length < 2 ||
    !tests.every((p) => /^tests\/[a-z0-9-]+\.test\.mjs$/.test(p))
  )
    return;
  const prior = runs.find(
    (r) =>
      r.head_sha === old &&
      r.head_branch === "main" &&
      r.event === "push" &&
      r.path === ".github/workflows/deploy-website.yml" &&
      r.run_attempt === 1 &&
      r.conclusion === "success" &&
      r.status === "completed" &&
      r.repository?.full_name === e.GITHUB_REPOSITORY &&
      r.head_repository?.full_name === e.GITHUB_REPOSITORY &&
      r.created_at?.slice(0, 10) === now.toISOString().slice(0, 10) &&
      Date.parse(r.created_at) <= +now
  );
  if (!prior) return;
  return path;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const git = (...args) =>
      execFileSync("git", args, {
        encoding: "utf8",
        maxBuffer: 32 * 1024 ** 2,
        stdio: ["ignore", "pipe", "pipe"]
      }).replace(/\n$/, "");
    const result = selectAnswer(
      process.env,
      git,
      (p) => readFileSync(p, "utf8"),
      JSON.parse(readFileSync(0, "utf8")).workflow_runs
    );
    if (result) console.log(result);
  } catch {
    console.error("No trusted parent evidence. Running complete validation.");
  }
}
