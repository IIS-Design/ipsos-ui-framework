# AI workflow entry points

Start with AGENTS.md and the target repository's instructions. Keep all kit content
in English. Inspect actual source APIs rather than assuming upstream shadcn behavior.
The kit is prepared locally; no remote repository, tag or hosted registry is guaranteed.
Never invent a source revision, deployment URL or completed publication.

## New project prompt

"Read the Ipsos UI Kit AGENTS.md, docs/ADOPTING.md and docs/PAGE-LAYOUT.md.
For a new independent directory, read docs/PROJECT-TEMPLATE.md and use the local
project:create command. It includes the full kit, offline guides and provenance.
Use React + TypeScript + Vite for a new simple prototype unless this project already
has a different stack. Adopt ApplicationShell and the required controls from a
verifiable source baseline. Import ui.css once and mount the shell once around the
routes, with a project-specific storageKey. Keep its top-right width toggle hidden
below md, retain responsive gutters and verify the remembered width preference.
Use Select / Combobox for single selection, MultiSelect with optional search for
immediate multiple selection, and DropdownMenu for actions. Read the relevant
component contracts; use HorizontalPanels when supporting panels are needed.
Keep application logic separate. Record imported files, hashes, source revision and
local changes in ui-kit.lock.json. If only an uncommitted local snapshot exists,
record that limitation explicitly. Run the project's checks and report actual results."

## Existing project adoption prompt

"Read this project's instructions and the kit's AGENTS.md and docs/ADOPTING.md.
Inspect the current stack, styles and shell before installing anything. Propose
only relevant kit components and preserve local customizations. Integrate page-width
controls into the existing shell when requested; installing source does not mount
it. Record a verified baseline and hashes. Check responsive layouts, keyboard/focus
and any changed dropdowns. Ask before materially changing product behavior or layout."

## Upgrade prompt

"Read the project's ui-kit.lock.json and the kit's AGENTS.md, CHANGELOG.md,
docs/releases.json and docs/UPDATING.md. Compare the recorded baseline with the
requested target revision. Run project:compare against the consumer from the kit
checkout and read docs/COMPARING.md. Use its read-only report to review local changes,
upstream changes, additions and dependency declarations. Read relevant migration notes, including the changes to
selection controls in 0.4 and the application shell in 0.5 when crossing those versions.
Use a three-way merge for customized files; do not reinstall with blind overwrite.
A missing baseline requires an initial audit. Validate, update per-file provenance
and report applied/skipped changes and remaining verification limits."

## Return an improvement prompt

"Read the kit's AGENTS.md and docs/CONTRIBUTING.md. Compare the project's UI changes
with its recorded baseline and the current kit. Promote reusable improvements,
exclude business logic, preserve compatible defaults and update actual previews,
contracts, inventory, migration notes and release metadata. Run npm run check and
relevant browser/independent-install checks. Prepare a reviewable diff; push only
within explicitly authorized scope."

## Release prompt

"Read AGENTS.md and docs/RELEASING.md. Review the complete diff and prepare a versioned
release with synchronized metadata, changed paths, compatibility and migration notes.
Run required checks. Inspect actual Git state and remotes before any authorized commit
or push. Report separately what is prepared, committed, pushed, tagged and deployed."

## Offline and catalog access

Canonical instructions live in source at AGENTS.md and docs/. The build copies them
to /AGENTS.md and /docs/, alongside /README.md and /CHANGELOG.md. The catalog footer's
For AI agents link opens the same instructions. Use raw Markdown or a checkout when
an AI cannot execute catalog JavaScript. Consumer copies must retain version/origin
information so later agents know which instructions and baseline they are reading.
