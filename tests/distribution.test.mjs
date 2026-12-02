import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
const read = (p) => readFile(p, "utf8");
const json = async (p) => JSON.parse(await read(p));
test("registry embeds exact source and resolves all local component dependencies", async () => {
  const registry = await json("public/registry.json");
  const componentFiles = (await readdir("src/components/ui")).filter((n) =>
    n.endsWith(".tsx"),
  );
  const blockFiles = (await readdir("src/components/blocks")).filter((n) =>
    n.endsWith(".tsx"),
  );
  assert.equal(
    registry.items.length,
    componentFiles.length + blockFiles.length + 1,
  );
  for (const entry of registry.items) {
    const item = await json(`public/r/${entry.name}.json`);
    assert.ok(
      item.dependencies.every((name) => name.includes("@")),
      "dependencies need compatible version ranges",
    );
    assert.ok(item.files.some((f) => f.path === "src/lib/utils.ts"));
    assert.ok(item.files.some((f) => f.path === "src/styles/tokens.css"));
    for (const file of item.files) {
      assert.equal(
        file.content,
        await read(file.path),
        `${entry.name}: stale ${file.path}`,
      );
      for (const match of file.content.matchAll(
        /@\/components\/ui\/([\w-]+)/g,
      )) {
        assert.ok(
          item.files.some(
            (f) =>
              f.path === `src/components/ui/${match[1]}.tsx` ||
              f.path === `src/components/ui/${match[1]}.ts`,
          ),
          `${entry.name}: missing ${match[1]}`,
        );
      }
      assert.ok(
        !file.content.includes("next/"),
        "primitives must remain framework-independent",
      );
    }
  }
});
test("AI docs ship unchanged and local Markdown links resolve", async () => {
  const paths = [
    "AGENTS.md",
    "README.md",
    "CHANGELOG.md",
    ...(await readdir("docs")).map((n) => `docs/${n}`),
  ];
  for (const path of paths) {
    const text = await read(path);
    assert.equal(await read(`public/${path}`), text);
    if (path.endsWith(".md"))
      for (const match of text.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)) {
        if (!match[1].includes("://"))
          await read(new URL(match[1], new URL(`../${path}`, import.meta.url)));
      }
  }
});
test("release metadata and inventory match the shipped component set", async () => {
  const pkg = await json("package.json");
  const releases = await json("docs/releases.json");
  assert.equal(releases.releases[0].version, pkg.version);
  const files = (await readdir("src/components/ui"))
    .filter((n) => n.endsWith(".tsx"))
    .map((n) => n.replace(".tsx", ""))
    .sort();
  assert.deepEqual(
    [
      ...new Set(
        releases.releases.flatMap((release) => release.affectedComponents),
      ),
    ].sort(),
    files,
  );
  for (const name of files)
    assert.match(
      await read("docs/COMPONENTS.md"),
      new RegExp(`\\|\\s+${name}\\s+\\|`),
    );
  assert.ok((await read("CHANGELOG.md")).includes(pkg.version));
});

test("new registry items include only their actual runtime dependency closure", async () => {
  const textarea = await json("public/r/textarea.json");
  assert.ok(
    !textarea.dependencies.some(
      (name) =>
        name.startsWith("cmdk@") || name.startsWith("react-day-picker@"),
    ),
  );
  const combo = await json("public/r/combobox.json");
  assert.ok(combo.dependencies.some((name) => name.startsWith("cmdk@")));
  assert.ok(
    !combo.dependencies.some((name) => name.startsWith("react-day-picker@")),
  );
  const picker = await json("public/r/date-picker.json");
  assert.ok(
    picker.dependencies.some(
      (name) =>
        name.startsWith("react-day-picker@9") ||
        name.startsWith("react-day-picker@^9"),
    ),
  );
  assert.ok(picker.files.some((file) => file.path.endsWith("/calendar.tsx")));
  for (const name of ["filtered-list", "edit-form"]) {
    const block = await json(`public/r/${name}.json`);
    assert.equal(block.type, "registry:block");
    assert.ok(
      block.files.some(
        (file) => file.target === `src/components/blocks/${name}.tsx`,
      ),
    );
  }
});

test("panel registry includes its relative CSS module and sizing utility", async () => {
  const panel = await json("public/r/horizontal-panels.json");
  const css = panel.files.find(
    (file) => file.path === "src/components/ui/horizontal-panels.module.css",
  );
  assert.equal(css?.type, "registry:file");
  assert.equal(css?.target, "@ui/horizontal-panels.module.css");
  assert.ok(
    panel.files.some((file) => file.path === "src/lib/panel-sizing.ts"),
  );
  assert.ok(
    panel.files.some((file) => file.path === "src/components/ui/button.tsx"),
  );
  assert.ok(
    !panel.dependencies.some(
      (name) =>
        name.startsWith("cmdk@") || name.startsWith("react-day-picker@"),
    ),
  );
  assert.equal(
    new Set(panel.files.map((file) => file.path)).size,
    panel.files.length,
  );
  const full = await json("public/r/ipsos-kit.json");
  assert.ok(full.files.some((file) => file.path === css.path));
});

test("multi-select ships its own helper and controls without command-search dependencies", async () => {
  const item = await json("public/r/multi-select.json");
  for (const path of [
    "src/lib/choice-options.ts",
    "src/components/ui/checkbox.tsx",
    "src/components/ui/input.tsx",
    "src/components/ui/form-control.ts",
  ])
    assert.ok(
      item.files.some((file) => file.path === path),
      `Missing ${path}`,
    );
  assert.ok(
    !item.dependencies.some(
      (name) =>
        name.startsWith("cmdk@") || name.startsWith("react-day-picker@"),
    ),
  );
  const combo = await json("public/r/combobox.json");
  assert.ok(
    combo.files.some((file) => file.path === "src/lib/choice-options.ts"),
  );
});
