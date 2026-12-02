# Compare a consumer with the kit

Added in 0.7.0. Run from the kit checkout, with the consumer's absolute directory:

```sh
npm run project:compare -- /absolute/path/to/consumer
```

For machine-readable JSON without npm's script banner:

```sh
node scripts/compare-project.mjs /absolute/path/to/consumer --json
```

The command reads ui-kit.lock.json, the consumer's actual files and package declarations,
and the current kit source. It does not write files, regenerate registry payloads,
install packages, change baselines or apply merges. Redirect stdout explicitly if you
want a saved report. No network or running catalog is required. A successful report
exits zero even when changes need review; missing/invalid manifests or unsafe paths fail.

## File states

| State | Meaning | Next action |
| ----- | ------- | ----------- |
| current | Local and target match the recorded baseline | Keep |
| upstream-only | Target changed; local still matches baseline | Review upstream diff and dependencies |
| local-only | Local changed; target still matches baseline | Preserve; consider a reusable contribution |
| merge-required | Both changed differently | Review baseline, local and target content |
| already-matches-target | Local equals target but baseline differs | Verify adoption and update provenance deliberately |
| local-missing | Consumer file is missing | Investigate intentional deletion or incomplete adoption |
| upstream-removed | Target file is missing | Review removal, replacements and local changes |
| both-missing | Neither file exists | Review the stale manifest entry |
| baseline-invalid | Recorded SHA-256 is missing/invalid | Audit and establish a baseline |

Hashes classify content changes; they cannot reconstruct old content or detect semantic
conflicts. upstream-only is a candidate for integration, not an overwrite instruction.
For customized files obtain baseline content from the recorded Git revision or a retained
snapshot. A local source path can change after adoption; verify hashes before using it.
Per-file hashes drive classification even when top-level version labels are the same.

## Additions and dependencies

The report follows local imports from adopted files in the current target. New transitive
files appear as required-addition. Other new components/helpers appear as available-addition
and are optional. Existing destination files are flagged and must never be overwritten
blindly. Paths are relative and checked against directory escape, including symlinks.

Dependency declarations used by the adopted target source are compared with package.json.
missing means undeclared; review-range means a different declaration string, not proven
incompatibility. No lockfile resolution, semver solving or package installation is done.
Inspect missingImports before integrating: an unresolved local import needs investigation.
Documentation, app-owned code and configuration are outside file classification unless
recorded as supported kit source; review migration guides/configuration separately.

## AI workflow

Read the target project's instructions, this report, UPDATING.md, CHANGELOG.md and
releases.json. Review relevant migration notes after its baseline. Preserve local-only
changes, inspect additions/deletions and plan three-way merges for merge-required files.
Only then apply authorized changes, run consumer checks and interface QA, and update
per-file hashes and adoption notes. Partial upgrades must remain explicit. The report
does not change ui-kit.lock.json or declare the project updated.

To return a local improvement, use CONTRIBUTING.md. A local-only file is evidence of a
customization, not proof that it belongs in every project. The tool compares one consumer
with this current checkout; it does not fetch remote branches or automatically scan repos.
