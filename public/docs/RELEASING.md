# Release and push

## Prepare

Review the complete diff and keep business logic out of shared source. Run npm run
check. Inspect desktop/mobile, keyboard navigation, overlays, disabled/error states
and source installation in a disposable consumer when tooling permits. Record limits.

Choose a version: patch for compatible fixes, minor for compatible additions, major
for incompatible APIs/defaults. During 0.x, incompatible changes require a new minor
and explicit migration notes. Before a release, align package.json, package-lock.json,
CHANGELOG.md, docs/releases.json and the catalog version. Generate the registry again.

Release records must contain status, version, date, base version, changed paths,
affected components, compatibility and migration instructions. Never rewrite old
release notes. Versions 0.1.0, 0.2.0, 0.3.0, 0.4.0, 0.5.0, 0.6.0, 0.7.0, 0.8.0, 0.9.0 and 0.10.0 are locally prepared, not published or tagged.

## Git and GitHub

Inspect `git status`, the branch and configured remotes. Do not invent a GitHub URL.
If the workspace is not a Git repository, initialize/setup it only as part of the
requested Git workflow. Use a focused branch and reviewable commit. Push or open a
PR when explicitly requested, respecting repository policies; never force-push or
push unrelated changes. If a remote is missing, report the missing destination.

After merge, create an annotated version tag on the verified release commit and
push it only within authorized scope. A GitHub release is optional but must use the
same notes and version. Resolve the tag to a commit for consumer provenance.
Never describe a local build as a published package or deployed catalog.

## Static catalog

Deploy dist/ to the chosen static host when authorized. The output includes component
registry JSON, AGENTS.md, README.md, CHANGELOG.md and public docs. The catalog should
not be the only place AI instructions exist: Git contains canonical readable sources.
Consumer upgrades and consumer deployment remain deliberate, separate steps.
