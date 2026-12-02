import { readFile, readdir, realpath, lstat } from "node:fs/promises";
import { resolve, relative, isAbsolute, join, dirname, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
if (!args[0] || args.includes("--help")) {
  console.log(
    "Usage: npm run project:compare -- <consumer-directory> [--json]",
  );
  process.exit(args.includes("--help") ? 0 : 1);
}
if (args.length > 2 || (args[1] && args[1] !== "--json"))
  throw new Error("Unexpected arguments. Use --help.");
const consumer = await realpath(resolve(args[0]));
const kitRoot = await realpath(root);
const json = async (path) => JSON.parse(await readFile(path, "utf8"));
const sha = (data) => createHash("sha256").update(data).digest("hex");
function contained(base, path) {
  if (
    typeof path !== "string" ||
    !path ||
    isAbsolute(path) ||
    path.includes("\\")
  )
    throw new Error(`Invalid relative path: ${path}`);
  const target = resolve(base, path),
    rel = relative(base, target);
  if (isAbsolute(rel) || rel === ".." || rel.startsWith("../"))
    throw new Error(`Path escapes project: ${path}`);
  return target;
}
async function safeRead(base, path) {
  const target = contained(base, path);
  let actual;
  try {
    actual = await realpath(target);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
  const rel = relative(base, actual);
  if (isAbsolute(rel) || rel === ".." || rel.startsWith("../"))
    throw new Error(`Symlink escapes project: ${path}`);
  if (!(await lstat(actual)).isFile())
    throw new Error(`Expected a file: ${path}`);
  return readFile(actual);
}
const manifestBytes = await safeRead(consumer, "ui-kit.lock.json");
if (!manifestBytes)
  throw new Error(
    "Missing ui-kit.lock.json. Audit the consumer and establish provenance before comparing.",
  );
const manifest = JSON.parse(manifestBytes.toString());
if (
  manifest.kit !== "ipsos-ui-framework" ||
  !Array.isArray(manifest.files) ||
  !manifest.files.length
)
  throw new Error(
    "Invalid kit manifest or empty file baseline; an initial audit is required.",
  );
const pkg = await json(join(kitRoot, "package.json"));
const consumerPkgBytes = await safeRead(consumer, "package.json");
const consumerPkg = consumerPkgBytes
  ? JSON.parse(consumerPkgBytes.toString())
  : {};
const source = new Map();
async function inventory(path) {
  for (const entry of await readdir(join(kitRoot, path), {
    withFileTypes: true,
  })) {
    const file = `${path}/${entry.name}`;
    if (entry.isDirectory()) await inventory(file);
    else if (/\.(tsx?|css)$/.test(file)) {
      const bytes = await safeRead(kitRoot, file);
      source.set(file, { hash: sha(bytes), content: bytes.toString() });
    }
  }
}
for (const path of [
  "src/components/ui",
  "src/components/blocks",
  "src/lib",
  "src/styles",
])
  await inventory(path);
const seenUpstream = new Set(),
  seenLocal = new Set();
const files = [];
for (const entry of manifest.files) {
  const { upstreamPath, localPath, upstreamSha256 } = entry;
  if (
    typeof upstreamPath !== "string" ||
    !/^src\/(components\/(ui|blocks)|lib|styles)\//.test(upstreamPath)
  )
    throw new Error(`Unsupported upstream path: ${upstreamPath}`);
  contained(kitRoot, upstreamPath);
  contained(consumer, localPath);
  if (seenUpstream.has(upstreamPath) || seenLocal.has(localPath))
    throw new Error("Duplicate manifest paths; audit required.");
  seenUpstream.add(upstreamPath);
  seenLocal.add(localPath);
  const local = await safeRead(consumer, localPath),
    target = source.get(upstreamPath);
  const localHash = local === null ? null : sha(local),
    targetHash = target?.hash ?? null;
  let status;
  if (!/^[a-f0-9]{64}$/i.test(upstreamSha256 || ""))
    status = "baseline-invalid";
  else if (localHash === null && targetHash === null) status = "both-missing";
  else if (localHash === null) status = "local-missing";
  else if (targetHash === null) status = "upstream-removed";
  else if (localHash === targetHash)
    status =
      localHash === upstreamSha256 ? "current" : "already-matches-target";
  else if (localHash === upstreamSha256) status = "upstream-only";
  else if (targetHash === upstreamSha256) status = "local-only";
  else status = "merge-required";
  files.push({
    upstreamPath,
    localPath,
    status,
    baselineSha256: upstreamSha256 ?? null,
    localSha256: localHash,
    targetSha256: targetHash,
    recordedLocalChanges: entry.localChanges || [],
    recordedSkippedChanges: entry.skippedChanges || [],
  });
}
const required = new Set(),
  missingImports = [],
  runtime = new Set();
function collect(path) {
  if (required.has(path)) return;
  required.add(path);
  const entry = source.get(path);
  if (!entry) return;
  const specs = [
    ...entry.content.matchAll(/(?:from|import)\s*["']([^"']+)["']/g),
  ].map((m) => m[1]);
  if (path.endsWith(".css"))
    for (const match of entry.content.matchAll(/@import\s+["']([^"']+)["']/g))
      specs.push(match[1]);
  for (const spec of specs) {
    if (spec.startsWith("@/") || spec.startsWith(".")) {
      const base = spec.startsWith("@/")
        ? `src/${spec.slice(2)}`
        : posix.normalize(posix.join(posix.dirname(path), spec));
      const dependency = [base, `${base}.tsx`, `${base}.ts`].find((p) =>
        source.has(p),
      );
      if (dependency) collect(dependency);
      else missingImports.push({ from: path, import: spec });
    } else if (!path.endsWith(".css")) {
      const dep = spec.startsWith("@")
        ? spec.split("/").slice(0, 2).join("/")
        : spec.split("/")[0];
      if (pkg.dependencies[dep]) runtime.add(dep);
    }
  }
}
for (const path of seenUpstream) if (source.has(path)) collect(path);
const additions = [];
for (const [path, target] of source)
  if (!seenUpstream.has(path)) {
    const local = await safeRead(consumer, path);
    additions.push({
      upstreamPath: path,
      suggestedLocalPath: path,
      status: required.has(path) ? "required-addition" : "available-addition",
      targetSha256: target.hash,
      destinationExists: local !== null,
      destinationMatches: local !== null && sha(local) === target.hash,
    });
  }
const dependencies = [...runtime].sort().map((name) => {
  const installedRange =
    consumerPkg.dependencies?.[name] ??
    consumerPkg.devDependencies?.[name] ??
    null;
  return {
    name,
    targetRange: pkg.dependencies[name],
    declaredRange: installedRange,
    status:
      installedRange === null
        ? "missing"
        : installedRange === pkg.dependencies[name]
          ? "same-range"
          : "review-range",
  };
});
const counts = {};
for (const file of files) counts[file.status] = (counts[file.status] || 0) + 1;
const report = {
  kit: pkg.name,
  consumer,
  target: {
    version: pkg.version,
    localPath: kitRoot,
    kind: "working-tree",
    note: "Target is the current local source, not a published release or guaranteed clean commit.",
  },
  baseline: {
    version: manifest.version ?? null,
    sourceCommit: manifest.sourceCommit ?? null,
    sourceSnapshot: manifest.sourceSnapshot ?? null,
  },
  summary: counts,
  files,
  additions,
  dependencies,
  missingImports,
  guidance: [
    "Read-only report: no source, manifest or dependency was modified.",
    "upstream-only means a file candidate, not approval to overwrite or a guarantee of semantic compatibility.",
    "merge-required needs baseline/local/target review. Hashes do not reconstruct baseline content.",
    "local-only changes may be reusable improvements; review CONTRIBUTING.md before promotion.",
    "already-matches-target still needs provenance review before updating its baseline.",
    "Missing/deleted files require review; never recreate or delete automatically.",
    "Dependency declarations are compared as strings; review-range does not imply incompatibility and installed versions are not inspected.",
    "Available additions outside the adopted scope are optional. Review required additions and existing destination files before integrating.",
    "Read CHANGELOG.md, docs/releases.json and relevant migration notes, then validate in the consumer.",
  ],
};
if (args[1] === "--json") console.log(JSON.stringify(report, null, 2));
else {
  console.log(
    `# Ipsos UI Kit update report\n\nConsumer: ${consumer}\nBaseline version: ${manifest.version || "unknown"}\nTarget: ${pkg.version} (local working tree)\n`,
  );
  for (const [status, count] of Object.entries(counts))
    console.log(`- ${status}: ${count}`);
  console.log("\n## Files\n");
  for (const file of files.filter((f) => f.status !== "current"))
    console.log(`- ${file.status}: ${file.localPath} <- ${file.upstreamPath}`);
  console.log("\n## Additions\n");
  for (const addition of additions)
    console.log(
      `- ${addition.status}: ${addition.upstreamPath}${addition.destinationExists ? " (destination already exists; inspect)" : ""}`,
    );
  console.log("\n## Dependency declarations\n");
  for (const dep of dependencies.filter((d) => d.status !== "same-range"))
    console.log(
      `- ${dep.status}: ${dep.name}: ${dep.declaredRange || "not declared"} -> ${dep.targetRange}`,
    );
  for (const missing of missingImports)
    console.log(`- unresolved import: ${missing.from} -> ${missing.import}`);
  console.log(
    "\n## Review guidance\n\n" +
      report.guidance.map((s) => `- ${s}`).join("\n"),
  );
}
