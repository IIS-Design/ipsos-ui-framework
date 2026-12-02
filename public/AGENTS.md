# Instructions for every AI contributor

Read this file first, then README.md, docs/AI-WORKFLOWS.md, docs/ARCHITECTURE.md,
docs/COMPONENTS.md, docs/ESSENTIALS.md, docs/BLOCKS.md, docs/PANELS.md, docs/PAGE-LAYOUT.md, docs/SELECTION-CONTROLS.md, CHANGELOG.md and docs/releases.json before editing or adopting UI.
All kit content MUST be English: UI copy, documentation, comments, examples, filenames,
release notes and contribution descriptions. User conversation may remain Spanish.

## Source of truth

- src/components/ui: reusable React primitives, initially extracted from ipsos-supplier-site.
- src/components/blocks: optional compositions; consumers own data and services.
- src/examples: complete compiled examples for the new essential components.
- src/styles/tokens.css: framework-independent design tokens.
- src/styles/ui.css: Tailwind 4 theme mapping and generic base styles.
- src/catalog.tsx and src/App.tsx: live documentation; previews must use actual primitives.
- docs: adoption, updates, promotion and release instructions. Keep these available in Git
  and in the built site. The build copies them to public/docs; do not edit generated copies.
- public/r and public/registry.json: generated shadcn-compatible registry. Run npm run
  registry:build after source changes; never hand-edit generated registry JSON.
  Keep relative CSS modules and local helper imports in each item's dependency closure.

## Required workflow

1. Inspect the installed API, affected source, provenance and consumer baseline. Do not
   assume an upstream shadcn API matches this kit.
2. Keep changes generic. Never import supplier business logic, data, authentication,
   secrets or Next.js-specific infrastructure into shared primitives.
3. Preserve the supplier visual foundation. Do not add dark mode or redesign without scope.
4. Update catalog examples, component inventory, migration guidance and changelog with
   every relevant change. Preserve old release notes. Record actual checks and limitations.
5. Run npm run check. For registry changes, run scripts/verify-consumer.mjs against
   the local catalog when network access is available; record CLI version and result. For UI changes, check desktop/mobile and keyboard interactions
   when browser tooling is available; report any verification that could not be completed.
6. Follow docs/RELEASING.md for versions, commits, tags and pushes. Push only within
   explicitly authorized scope. Never claim a local change is a published release.

## Working in a consumer repository

Read that repository's own instructions too. Record the framework origin and exact
source commit (or a release tag resolved to a commit), imported files, upstream hashes
and local customizations in ui-kit.lock.json using docs/consumer-manifest.example.json.
For updates, compare the recorded baseline with the requested target. Use a three-way
comparison for locally modified files; do not overwrite customizations blindly. A missing
baseline requires an initial audit, not a guessed update. Follow docs/UPDATING.md.

## Returning an improvement

Follow docs/CONTRIBUTING.md. Reproduce the need, remove application coupling, preserve
compatible defaults, add a live example and migration notes, validate, then prepare a
reviewable commit/PR. A consumer improvement is not automatically a global default.

## Clarification and scope

Verify assumptions before implementation. If missing information or materially different
approaches require a product decision, ask the user before implementing the dependent
solution. Once a direction is approved, complete that scope without repeated permission
requests. Keep research and comparison read-only unless implementation is authorized.

## General accessibility guidance

Follow the General accessibility rules in docs/ARCHITECTURE.md: provide visible
labels, meaningful accessible names, associated errors and keyboard/focus validation.
Keep this general guidance centralized; do not repeat the same advisory on each
component page. Component-specific accessibility instructions still belong with
the relevant component contract. Do not claim a formal audit has been passed.

## Catalog presentation

Use the exact header name Ipsos UI Kit without an icon or separator. Keep the catalog
layout to the left navigation and main content; do not reintroduce a right-hand outline.
Keep general integration and prototype limitations in docs/BLOCKS.md and architecture
guidance instead of repeating advisory panels on component or block pages.

## Selection control consistency

Use kit Select in examples and product controls; browser-native option lists need
an explicit product reason. Reuse the choice styles in form-control.ts for caret,
trigger, list surface and rows. Use Combobox for searchable single selection and
MultiSelect for immediate multiple selection, with searchable when needed. Keep
DropdownMenu for actions/preferences. Validate long labels, scrolling, keyboard,
disabled/empty states and portals inside dialogs. See SELECTION-CONTROLS.md.

Keep the AI contributor link in the catalog footer. Sidebar groups must be collapsible
and keyboard-operable; component search must remain available independently of group
visibility. Panel previews use browser resizing rather than a separate width selector.

New projects must include ApplicationShell or an equivalent PageWidthProvider,
top-right PageWidthToggle and width-bound content. Use a project-specific storageKey.
Preserve page gutters at full width; this feature changes width, not height or browser
fullscreen. See docs/PAGE-LAYOUT.md before adapting an existing shell.

PageWidthToggle is hidden on mobile (below md / 48rem); preserve this shared default
in the catalog and new-project shells. Resizing must retain the saved width preference.

Component and block Preview tabs contain only interactive demonstrations. Put install
commands, usage examples and integration guides in Usage example; keep canonical
source and the registry-source link in Source code. General setup belongs in Get started.

For a new independent project, prefer npm run project:create -- <new-directory>.
Read docs/PROJECT-TEMPLATE.md first. Never run the generator over an existing project.
Keep generated offline AI guides and provenance; never invent a clean source commit
for a local snapshot. Validate the generated project independently after template edits.

Before consumer upgrades, run project:compare against its directory and read
docs/COMPARING.md. Treat upstream-only as a review candidate, preserve local-only
changes and review merge-required files using baseline content. Do not claim hash
comparison applies a merge or proves semantic compatibility. The tool must stay read-only.

Use Sheet for modal edge overlays and HorizontalPanels for persistent supporting
regions. Read docs/DISCLOSURES.md before adopting Sheet or Accordion; sheets require
a title/description and accordions require unique item values and a chosen single/
multiple mode. Validate nested selectors, focus restoration and responsive scrolling.

For reusable navigation, read docs/NAVIGATION.md. New projects use ApplicationShell
navigationGroups and router-owned activeHref. Do not build business permissions into
shared links. Disabled links are presentational, not authorization checks.

Read docs/DATA-DISPLAY.md for DataTable and charts. Table rows/column IDs must be
unique; selection is client-side and does not imply a bulk server action. Charts
are small single-series SVG displays; preserve the accessible data view and do not
claim support for remote datasets, virtualization or arbitrary analytics dashboards.
