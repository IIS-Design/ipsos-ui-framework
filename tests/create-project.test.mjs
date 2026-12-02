import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

test("new-project generator records exact source, offline instructions and refuses existing destinations", async () => {
  const parent = await mkdtemp(join(tmpdir(), "ipsos-starter-test-"));
  const destination = join(parent, "prototype");
  execFileSync(process.execPath, ["scripts/create-project.mjs", destination], {
    stdio: "pipe",
  });
  const manifest = JSON.parse(
    await readFile(join(destination, "ui-kit.lock.json"), "utf8"),
  );
  for (const file of manifest.files) {
    const actual = createHash("sha256")
      .update(await readFile(join(destination, file.localPath)))
      .digest("hex");
    assert.equal(actual, file.upstreamSha256, file.localPath);
  }
  const pkg = JSON.parse(
    await readFile(join(destination, "package.json"), "utf8"),
  );
  assert.ok(!pkg.devDependencies.shiki && !pkg.dependencies.shiki);
  assert.equal(manifest.components.length, 40);
  assert.equal(manifest.blocks.length, 3);
  assert.match(
    await readFile(join(destination, "AGENTS.md"), "utf8"),
    /docs\/ui-kit/,
  );
  assert.match(
    await readFile(join(destination, "src/App.tsx"), "utf8"),
    /prototype:full-width/,
  );
  assert.ok(
    await readFile(join(destination, "docs/ui-kit/docs/UPDATING.md"), "utf8"),
  );
  await writeFile(join(destination, "sentinel.txt"), "keep this");
  assert.throws(() =>
    execFileSync(
      process.execPath,
      ["scripts/create-project.mjs", destination],
      { stdio: "pipe" },
    ),
  );
  assert.equal(
    await readFile(join(destination, "sentinel.txt"), "utf8"),
    "keep this",
  );
});
