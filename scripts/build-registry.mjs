import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { basename, posix } from "node:path";
const read = (p) => readFile(p, "utf8");
const pkg = JSON.parse(await read("package.json"));
const names = (await readdir("src/components/ui")).sort();
const blockNames = (await readdir("src/components/blocks"))
  .filter((n) => n.endsWith(".tsx"))
  .sort();
await mkdir("public/r", { recursive: true });
await mkdir("public/docs", { recursive: true });
async function file(path, type, target) {
  return {
    path,
    type,
    ...(target ? { target } : {}),
    content: await read(path),
  };
}
const shared = [
  await file("src/lib/utils.ts", "registry:lib"),
  await file("src/styles/tokens.css", "registry:file", "src/styles/tokens.css"),
  await file("src/styles/ui.css", "registry:file", "src/styles/ui.css"),
];
const ui = await Promise.all(
  names.map((n) =>
    n.endsWith(".css")
      ? file(`src/components/ui/${n}`, "registry:file", `@ui/${n}`)
      : file(`src/components/ui/${n}`, "registry:ui"),
  ),
);
const libraries = await Promise.all(
  (await readdir("src/lib"))
    .filter((n) => n.endsWith(".ts"))
    .map((n) => file(`src/lib/${n}`, "registry:lib")),
);
const blocks = await Promise.all(
  blockNames.map((n) =>
    file(
      `src/components/blocks/${n}`,
      "registry:component",
      `src/components/blocks/${n}`,
    ),
  ),
);
const all = [...ui, ...blocks, ...libraries];
function collect(entry, selected = new Set()) {
  if (!entry || selected.has(entry)) return selected;
  selected.add(entry);
  for (const match of entry.content.matchAll(
    /(?:from|import)\s*["']([^"']+)["']/g,
  )) {
    const specifier = match[1];
    const localPath = specifier.startsWith("@/")
      ? `src/${specifier.slice(2)}`
      : specifier.startsWith(".")
        ? posix.normalize(posix.join(posix.dirname(entry.path), specifier))
        : null;
    if (!localPath) continue;
    const dependency = all.find((f) =>
      [localPath, `${localPath}.tsx`, `${localPath}.ts`].includes(f.path),
    );
    if (!dependency)
      throw new Error(
        `Missing local dependency ${specifier} from ${entry.path}`,
      );
    collect(dependency, selected);
  }
  return selected;
}
function dependenciesFor(files) {
  const result = new Set();
  for (const entry of files.filter((file) => /\.tsx?$/.test(file.path)))
    for (const match of entry.content.matchAll(
      /(?:from|import)\s*["']([^"']+)["']/g,
    )) {
      const specifier = match[1];
      if (specifier.startsWith(".") || specifier.startsWith("@/")) continue;
      const name = specifier.startsWith("@")
        ? specifier.split("/").slice(0, 2).join("/")
        : specifier.split("/")[0];
      if (name === "react" || name === "react-dom") continue;
      if (!pkg.dependencies[name])
        throw new Error(`Undeclared dependency ${name}`);
      result.add(`${name}@${pkg.dependencies[name]}`);
    }
  return [...result].sort();
}
const items = [];
const entries = [
  ["ipsos-kit", null],
  ...all
    .filter((f) => f.path.endsWith(".tsx"))
    .map((f) => [basename(f.path, ".tsx"), f]),
];
for (const [name, entry] of entries) {
  const files = [
    ...new Map(
      [...(entry ? collect(entry) : all), ...shared].map((f) => [f.path, f]),
    ).values(),
  ];
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type:
      !entry || entry.path.includes("/blocks/")
        ? "registry:block"
        : "registry:ui",
    title: name === "ipsos-kit" ? "Ipsos UI Kit" : name,
    description: `Ipsos UI Kit ${pkg.version}. Light corporate theme, React and Tailwind 4.`,
    dependencies: dependenciesFor(files),
    files,
  };
  await writeFile(
    `public/r/${name}.json`,
    JSON.stringify(item, null, 2) + "\n",
  );
  items.push({ ...item, files: files.map(({ content, ...f }) => f) });
}
await writeFile(
  "public/registry.json",
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "ipsos-ui",
      items,
    },
    null,
    2,
  ) + "\n",
);
for (const name of await readdir("docs"))
  if (name.endsWith(".md") || name.endsWith(".json"))
    await writeFile(`public/docs/${name}`, await read(`docs/${name}`));
for (const name of ["AGENTS.md", "README.md", "CHANGELOG.md"])
  await writeFile(`public/${name}`, await read(name));
console.log(
  `Built ${items.length} registry items and public AI documentation for ${pkg.version}.`,
);
