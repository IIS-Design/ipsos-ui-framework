import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
const sha = (data) => createHash("sha256").update(data).digest("hex");
const run = (dir) =>
  JSON.parse(
    execFileSync(
      process.execPath,
      ["scripts/compare-project.mjs", dir, "--json"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    ),
  );
test("comparison classifies hashes without changing consumer files and finds transitive additions", async () => {
  const dir = await mkdtemp(join(tmpdir(), "ipsos-compare-"));
  const files = [];
  async function add(name, status) {
    const path = `src/components/ui/${name}.tsx`;
    const target = await readFile(path);
    let content = target,
      baseline = sha(target);
    if (status === "local-only") content = Buffer.from("local override");
    if (status === "upstream-only") {
      content = Buffer.from("old upstream");
      baseline = sha(content);
    }
    if (status === "merge-required") {
      content = Buffer.from("local edits");
      baseline = sha("old upstream");
    }
    if (status === "already-matches-target") baseline = sha("old upstream");
    if (status === "baseline-invalid") baseline = "REPLACE_WITH_HASH";
    await mkdir(dirname(join(dir, path)), { recursive: true });
    if (status !== "local-missing") await writeFile(join(dir, path), content);
    files.push({
      upstreamPath: path,
      localPath: path,
      upstreamSha256: baseline,
    });
  }
  await add("button", "current");
  await add("input", "local-only");
  await add("card", "upstream-only");
  await add("badge", "merge-required");
  await add("label", "already-matches-target");
  await add("textarea", "local-missing");
  await add("checkbox", "baseline-invalid");
  files.push({
    upstreamPath: "src/lib/removed.ts",
    localPath: "src/lib/removed.ts",
    upstreamSha256: sha("old"),
  });
  await mkdir(join(dir, "src/lib"), { recursive: true });
  await writeFile(join(dir, "src/lib/removed.ts"), "old");
  const manifest = JSON.stringify({
    kit: "ipsos-ui-framework",
    version: "test",
    files,
  });
  await writeFile(join(dir, "ui-kit.lock.json"), manifest);
  await writeFile(
    join(dir, "package.json"),
    JSON.stringify({ dependencies: { react: "custom-range" } }),
  );
  const result = run(dir);
  assert.deepEqual(
    result.files.map((f) => f.status),
    [
      "current",
      "local-only",
      "upstream-only",
      "merge-required",
      "already-matches-target",
      "local-missing",
      "baseline-invalid",
      "upstream-removed",
    ],
  );
  assert.ok(
    result.additions.some(
      (f) =>
        f.upstreamPath === "src/lib/utils.ts" &&
        f.status === "required-addition",
    ),
  );
  assert.ok(result.additions.some((f) => f.status === "available-addition"));
  assert.ok(result.dependencies.some((d) => d.status === "missing"));
  assert.ok(
    result.dependencies.some(
      (d) => d.name === "react" && d.status === "review-range",
    ),
  );
  assert.equal(await readFile(join(dir, "ui-kit.lock.json"), "utf8"), manifest);
  assert.equal(
    await readFile(join(dir, "src/components/ui/input.tsx"), "utf8"),
    "local override",
  );
});
test("comparison rejects missing baselines, escaping paths and symlinks", async () => {
  const dir = await mkdtemp(join(tmpdir(), "ipsos-compare-invalid-"));
  assert.throws(() => run(dir));
  const write = (files) =>
    writeFile(
      join(dir, "ui-kit.lock.json"),
      JSON.stringify({ kit: "ipsos-ui-framework", files }),
    );
  const entry = {
    upstreamPath: "src/lib/utils.ts",
    localPath: "../outside",
    upstreamSha256: sha("old"),
  };
  await write([entry]);
  assert.throws(() => run(dir));
  const outside = await mkdtemp(join(tmpdir(), "ipsos-outside-"));
  await writeFile(join(outside, "file"), "outside");
  await symlink(join(outside, "file"), join(dir, "escape"));
  await write([{ ...entry, localPath: "escape" }]);
  assert.throws(() => run(dir));
});
