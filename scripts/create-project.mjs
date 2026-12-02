import { readFile, writeFile, mkdir, cp, readdir } from "node:fs/promises";
import {
  resolve,
  dirname,
  basename,
  join,
  isAbsolute,
  relative,
} from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
if (!args[0] || args.includes("--help")) {
  console.log(
    "Usage: npm run project:create -- <new-directory> [--name <package-name>]",
  );
  process.exit(args.includes("--help") ? 0 : 1);
}
if (args.length !== 1 && !(args.length === 3 && args[1] === "--name"))
  throw new Error("Unexpected arguments. Use --help.");
const destination = resolve(args[0]);
const name =
  args[2] ||
  basename(destination)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
if (!/^[a-z0-9][a-z0-9-]{0,99}$/.test(name))
  throw new Error(
    "Use a lowercase package name containing letters, numbers and hyphens.",
  );
// Read canonical source directly: creation must not mutate the kit's public output.
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const sourceFiles = [];
async function collectSource(path) {
  for (const entry of (
    await readdir(join(root, path), { withFileTypes: true })
  ).sort((a, b) => a.name.localeCompare(b.name))) {
    const file = `${path}/${entry.name}`;
    if (entry.isDirectory()) await collectSource(file);
    else if (/\.(tsx?|css)$/.test(entry.name))
      sourceFiles.push({
        path: file,
        content: await readFile(join(root, file), "utf8"),
      });
  }
}
for (const path of [
  "src/components/ui",
  "src/components/blocks",
  "src/lib",
  "src/styles",
])
  await collectSource(path);
const item = { files: sourceFiles };
let headCommit = null,
  repository = null,
  gitState = "unavailable";
try {
  headCommit = execFileSync("git", ["rev-parse", "HEAD"], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
  gitState = execFileSync(
    "git",
    ["status", "--porcelain", "--untracked-files=all"],
    { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
  ).trim()
    ? "dirty"
    : "clean";
  try {
    repository = execFileSync("git", ["remote", "get-url", "origin"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    /* A local repository may have no remote. */
  }
} catch {
  /* Local snapshots do not have a Git revision. */
}
const sourceCommit = gitState === "clean" ? headCommit : null;
const files = item.files.map(({ path, content }) => {
  const target = resolve(destination, path);
  const rel = relative(destination, target);
  if (isAbsolute(rel) || rel.startsWith("..") || !path.startsWith("src/"))
    throw new Error(`Unsafe registry path: ${path}`);
  return { path, target, content };
});
// Never reuse an existing directory, even when it looks empty. No overwrite mode.
await mkdir(destination);
await cp(join(root, "templates/react-vite"), destination, {
  recursive: true,
  force: false,
});
for (const { target, content } of files) {
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content, { flag: "wx" });
}
for (const path of ["tsconfig.json", "vite.config.ts", "components.json"])
  await cp(join(root, path), join(destination, path), { force: false });
await mkdir(join(destination, "docs/ui-kit"), { recursive: true });
for (const path of ["AGENTS.md", "README.md", "CHANGELOG.md"])
  await cp(join(root, path), join(destination, "docs/ui-kit", path));
await cp(join(root, "docs"), join(destination, "docs/ui-kit/docs"), {
  recursive: true,
});
const devDependencies = Object.fromEntries(
  [
    "@tailwindcss/vite",
    "@types/node",
    "@types/react",
    "@types/react-dom",
    "tailwindcss",
    "typescript",
    "vite",
  ].map((key) => [key, pkg.devDependencies[key]]),
);
await writeFile(
  join(destination, "package.json"),
  JSON.stringify(
    {
      name,
      version: "0.0.0",
      private: true,
      type: "module",
      engines: { node: ">=22.12" },
      scripts: {
        dev: "vite --host 127.0.0.1",
        typecheck: "tsc --noEmit",
        build: "npm run typecheck && vite build",
        check: "npm run build",
        preview: "vite preview --host 127.0.0.1",
      },
      dependencies: pkg.dependencies,
      devDependencies,
    },
    null,
    2,
  ) + "\n",
);
const appPath = join(destination, "src/App.tsx");
await writeFile(
  appPath,
  (await readFile(appPath, "utf8")).replaceAll("__PROJECT_NAME__", name),
);
const sha = (text) => createHash("sha256").update(text).digest("hex");
const snapshotSha256 = sha(
  files
    .map((f) => `${f.path}\0${sha(f.content)}\n`)
    .sort()
    .join(""),
);
await writeFile(
  join(destination, "ui-kit.lock.json"),
  JSON.stringify(
    {
      kit: pkg.name,
      repository,
      version: pkg.version,
      sourceCommit,
      sourceSnapshot: {
        kind: sourceCommit ? "git-commit" : "local-snapshot",
        localPath: root,
        headCommit,
        gitState,
        sha256: snapshotSha256,
      },
      adoptedAt: new Date().toISOString(),
      components: item.files
        .filter((f) => /^src\/components\/ui\/.*\.tsx$/.test(f.path))
        .map((f) => basename(f.path, ".tsx")),
      blocks: item.files
        .filter((f) => f.path.startsWith("src/components/blocks/"))
        .map((f) => basename(f.path, ".tsx")),
      files: files.map((f) => ({
        upstreamPath: f.path,
        localPath: f.path,
        sourceCommit,
        upstreamSha256: sha(f.content),
        localChanges: [],
        skippedChanges: [],
      })),
      documentation: { localPath: "docs/ui-kit", version: pkg.version },
      notes: sourceCommit
        ? []
        : [
            "Local snapshot: no verified clean source commit. Compare recorded file hashes; do not guess a Git baseline.",
          ],
    },
    null,
    2,
  ) + "\n",
);
await writeFile(
  join(destination, ".gitignore"),
  "node_modules/\ndist/\n.env\n.env.*\n!.env.example\n.DS_Store\n",
);
await writeFile(
  join(destination, "AGENTS.md"),
  `# Instructions for AI contributors\n\nRead this file, README.md and ui-kit.lock.json first. Kit origin instructions and\ncontracts are available offline under docs/ui-kit/AGENTS.md and docs/ui-kit/docs/.\nAll project UI, documentation and code comments must remain English.\n\nThis project owns its imported source. Preserve Ipsos styles and existing APIs.\nApplicationShell wraps the application once and includes a saved width preference;\nkeep the toggle hidden below md and retain page gutters. Use kit selection controls.\nKeep application logic outside src/components/ui.\n\nBefore updating, read docs/ui-kit/docs/UPDATING.md and compare the recorded baseline\nwith the requested source. Never overwrite customized files blindly. If the baseline\nis a local snapshot, use recorded hashes and inspect its current source location;\ndo not invent a commit. Record local changes and skipped upstream changes.\nPromote generic improvements using docs/ui-kit/docs/CONTRIBUTING.md. Push only when\nexplicitly authorized. Run npm run check and relevant browser checks after changes.\n`,
);
await writeFile(
  join(destination, "README.md"),
  `# ${name}\n\nReact + TypeScript + Vite prototype with the complete Ipsos UI Kit ${pkg.version}.\n\n## Start\n\nRequires Node.js 22.12+ and npm.\n\n\`\`\`sh\nnpm install\nnpm run dev\n\`\`\`\n\nCommit the generated package-lock.json after installation for reproducible installs.\nRun npm run check to type-check and build. Open the local URL printed by Vite.\n\n## Project structure\n\n- src/App.tsx: Home/About sample with hash navigation; replace with your application.\n- src/components/ui: complete editable primitives; blocks live in src/components/blocks.\n- src/styles: shared tokens and Tailwind theme, imported once in main.tsx.\n- docs/ui-kit: offline kit instructions, contracts, migrations and workflows.\n- ui-kit.lock.json: actual imported hashes and source provenance.\n\nApplicationShell is mounted once with the storage key ${name}:full-width. The width\ntoggle is hidden below md. No backend, authentication or router dependency is included.\n\nRead AGENTS.md before working with AI. Read docs/ui-kit/docs/UPDATING.md before\nupgrading source. No Git repository, remote, hosting or automatic updates are created.\n`,
);
console.log(
  `Created ${destination}\nNext: open the directory, run npm install, then npm run dev.\nSource baseline: ${sourceCommit || `local snapshot ${snapshotSha256}`}`,
);
