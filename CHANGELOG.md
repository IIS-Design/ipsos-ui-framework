# Changelog

## Catalog subpath hosting fix — 2026-12-02

- Generate relative catalog assets so root and subpath deployments both load.
- Resolve documentation, registry links and install commands from the catalog base.
- Component APIs and consumer source remain unchanged. Redeploy the catalog and serve
  subpath URLs with a trailing slash; strip the prefix before forwarding to Nginx.


## 0.10.0 — 2026-12-01 — Prepared locally

- Add generic DataTable with numeric/text sorting, current-page selection, pagination,
  page-size choice and configurable visible columns. Preserve off-page selections.
- Add responsive single-series BarChart, LineChart and DonutChart with semantic SVG
  descriptions, titles, legends and an expandable data table. No new runtime packages.
- Include complete examples, helpers, source distribution and new-project inventory.
- Keep helper basenames distinct from components for shadcn import rewriting. Project
  generation now reads canonical source directly without regenerating shared public output.

Read docs/DATA-DISPLAY.md before adoption.

## 0.9.0 — 2026-12-01 — Prepared locally

- Add SiteNavigation and MobileNavigation with collapsible groups, active-page links,
  disabled entries and a modal mobile menu that closes after navigation.
- Extend ApplicationShell with optional navigationGroups/activeHref and integrate
  grouped navigation in the new-project template. Existing custom header slots remain.
- Complete the narrow-browser follow-up for Sheet and Accordion at a measured 300px.

Read docs/NAVIGATION.md for integration contracts.

## 0.8.0 — 2026-12-01 — Prepared locally

- Add Sheet with four edge placements, modal focus management, accessible close controls
  and viewport-bounded scrolling. Include a nested selector and retained draft example.
- Add Accordion with single/multiple expansion, disabled items and Radix keyboard behavior.
- Include both components in the registry, complete examples and new-project generator.
  No additional runtime dependency. Read docs/DISCLOSURES.md before adoption.

## 0.7.0 — 2026-12-01 — Prepared locally

- Add read-only project:compare reports for per-file upstream/local changes, missing
  files, required/optional additions and package declaration review.
- Support recorded local-snapshot hashes without inventing a Git baseline. Reject
  escaping paths and symlinks; do not write consumer files or apply merges.

See docs/COMPARING.md for report meanings and limits.

## 0.6.0 — 2026-12-01 — Prepared locally

- Add a local React/Vite project generator with the complete kit, mounted ApplicationShell,
  basic navigation, offline AI instructions and exact source hashes. Existing destinations
  are refused; dependency installation, Git setup and publication remain explicit steps.
- Record local snapshots honestly when a verified clean Git baseline is unavailable.


- Add lazy-loaded Shiki highlighting to catalog code blocks with a light theme,
  language toolbar, plain-text fallback and original-source copying. Catalog only.

- Keep component/block Preview tabs focused on demos; move installation and guide
  links into Usage example and registry links into Source code.

- Center copy-button icons/text consistently and simplify palette cards to color
  name and HEX, removing token identifiers and per-card copy controls.

- Refresh Get started introduction, installation, architecture, page layout and AI
  workflows for the application shell, mobile width control, selectors and local release state.

- Hide PageWidthToggle below the md breakpoint in the shared component, including
  the catalog and new-project shell. Preserve the saved width preference.

## 0.5.0 — 2026-12-01 — Prepared locally

- Adapt supplier page-width controls into PageWidthProvider, PageWidthToggle and PageWidthContent.
- Add ApplicationShell as the default starting composition for new projects, with a top-right width toggle.
- Preserve 75rem/100% behavior, saved preference and cross-tab updates; keep storage keys configurable.
- Integrate the control into the catalog while preserving its existing standard width.
- Document new-project wiring and existing-project migration in PAGE-LAYOUT.md and MIGRATING-0.5.md.


- Remove the panel preview's Available width control; use browser/container resizing.
- Move the AI contributor link from the header to the footer.
- Make all sidebar sections collapsible with native keyboard-operable disclosure controls.

- Align the left panel example trigger before its heading and extend its separator
  through the header by wrapping the complete main region in HorizontalPanelContent.

## 0.4.0 — 2026-12-01 — Prepared locally

- Replaced native panel-example selects with kit Select, including both caret and list surfaces.
- Standardized selector caret geometry, opaque overlay styling, trigger-width lists, long-label wrapping and bounded scrolling.
- Added MultiSelect with immediate checkbox selection, optional search, visible-result bulk toggling and clear controls.
- Unified case/accent-insensitive label/value search with stable ordering; documented the change from Combobox fuzzy matching.
- Added action-menu group, label, checkbox and radio exports, plus complete examples and a selection-control guide.
- Added long-list, disabled, invalid, empty and nested-dialog examples, and selection logic checks.
- Kept field contents aligned at the top in mixed-height grids so labels and selectors do not spread vertically.

Migration: docs/MIGRATING-0.4.md. Actual checks and limitations: docs/VALIDATION.md.
Supplier and dashboard are unchanged. No remote release or deployment.

## 0.3.0 — 2026-12-01 — Prepared locally

- Added supplier-derived HorizontalPanels with left context and right resizable variants, expand/collapse, drag-to-edge collapse, double-click width reset and keyboard resizing.
- Added narrow-container stacking, explicit hidden/inert state and focus restoration for collapse initiated inside a disappearing region. Main-content width limits include the divider.
- Added complete panel examples, CSS source view, API contracts and migration notes.
- Extended registry collection to include local library and relative CSS-module dependencies; added independent panel-install verification and sizing boundary tests.

Compatibility and migration: docs/MIGRATING-0.3.md. Source attribution: docs/source-provenance.json.
Actual checks and limitations: docs/VALIDATION.md. Supplier is unchanged; no remote release or deployment.

## 0.2.0 — 2026-12-01 — Prepared locally

- Completed the sampled mobile review at measured 333px and 416px widths; added a visible roadmap with supplier expand/collapse and draggable-resize panels as the next planned extraction. Detailed checks and remaining device limitations are recorded in docs/VALIDATION.md.

- Simplified catalog branding to Ipsos UI Kit, removed the right-hand outline column and centralized block integration guidance instead of repeating a notice on block pages.

- Moved the repeated component-page accessibility advisory into general architecture and AI contributor guidance.

- Added 12 essential components, including searchable Combobox, Calendar and single/range date pickers. Existing tokens and primitive defaults are preserved.
- Added complete, compiled examples for each new component in src/examples/.
- Added optional FilteredList and EditForm blocks with working local interactions and explicit integration contracts.
- Extended the registry to distribute blocks and component-specific dependency ranges.
- Added a disposable-consumer verification script using the official shadcn CLI.
- Added component contracts, block guidance and migration notes.

Changed paths and affected items: docs/releases.json. Migration: docs/MIGRATING-0.2.md.
Validation and limitations: docs/VALIDATION.md. No remote release or deployment.

## 0.1.0 — 2026-12-01 — Prepared locally

Initial extraction from the local ipsos-supplier-site UI. No supplier changes,
remote push, release tag or deployment are part of this initial delivery.

- Added 20 React primitives and shared form-control styles in src/components/ui/.
- Extracted light theme tokens and generic Tailwind 4 styling in src/styles/.
- Added a searchable live catalog, source/example views, foundations and workflow guides.
- Added a generated full-kit and individual-component shadcn registry.
- Added persistent AI instructions, adoption/update/promotion/release guides and a
  per-file consumer provenance manifest example.

Compatibility: React, TypeScript, Tailwind 4, @ alias mapped to src. This is the
initial baseline; no previous kit version exists. No dark theme or compliance audit.
Migration: follow docs/ADOPTING.md. Existing applications require a reviewed import;
registry installation must not blindly replace customized components.
