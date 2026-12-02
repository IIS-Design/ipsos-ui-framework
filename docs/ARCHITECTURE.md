# Architecture

## Layers

1. Foundation: src/styles/tokens.css is plain CSS and works without React.
2. React primitives: src/components/ui uses Radix, CVA and the shared cn utility.
3. Compositions: ApplicationShell is the new-project base; FilteredList and EditForm
   are optional blocks with application-owned data/services.
4. Catalog: Vite application with live previews, example code, source links and guides.
5. Distribution: generated shadcn registry JSON embeds real source, plus public docs.

The initial theme is light-only, based on supplier colors and Arial/Helvetica. Inputs
are 40px high. Preserve variant APIs extracted from the supplier; do not assume every
upstream shadcn variant exists. There is no WCAG certification; accessibility requires
validation in each application context. Existing dark utility classes are inherited
source, not a supported dark theme.

## Ownership

Consumers use independent repositories and own their incorporated source. They may
extend it locally and later propose reusable improvements here. Git releases and
consumer baseline manifests support deliberate updates. No automatic cross-repo sync.

React + Vite is the default for simple prototypes. Next.js remains a consumer choice;
retain client boundaries and avoid pulling server-only code into primitives. Non-React
sites may adopt tokens and visual conventions without a React migration.

## Scope

Version 0.10.0 contains 40 components, one shared form-control style module, and three
corporate blocks. The original 20 primitives retain their APIs.
Business screens, supplier navigation, prototype tools, country data and authentication
are excluded. Date selection now uses DayPicker v9 through kit wrappers. Horizontal panels preserve supplier expand/collapse and right-hand resizing; see PANELS.md. Registry generation never imports the supplier at build time.

## General accessibility rules

Supply visible labels, meaningful accessible names and associated error text.
Validate keyboard navigation and focus behavior in each consuming application.
The kit has not undergone a formal accessibility audit. These shared responsibilities
belong in general guidance rather than repeated notices on every component page.

## Choice controls

Use Select for single values, Combobox for searchable single values and MultiSelect
for immediate multiple selection with optional search. Share choice styles from
form-control.ts and filtering/selection helpers from choice-options.ts. Keep actions
in DropdownMenu. Read SELECTION-CONTROLS.md before introducing another selector.

## Default application layout

New projects start with ApplicationShell, including PageWidthProvider and the
top-right PageWidthToggle, hidden below md (48rem / 768px). Content defaults to 75rem
and can expand to 100%, preserving gutters and the saved project-specific preference.
Read PAGE-LAYOUT.md for persistence, existing-shell integration and responsive gutters.

## Catalog and release state

Get started links cover installation, architecture, page layout, selection controls
and AI workflows. Sidebar groups collapse; the AI contributor entry is in the footer.
Canonical guides remain in source and are copied unchanged into public output.
Version 0.10.0 is prepared locally. Source installation and deliberate baseline-aware
upgrades are available; GitHub setup and hosting remain
deferred. The local project:create generator scaffolds a configured project with
ApplicationShell; read PROJECT-TEMPLATE.md.

## Catalog code presentation

Preview contains interactive demonstrations only. Usage example contains installation,
usage and integration links. Source code contains canonical source and its registry link.
General setup remains in Get started. The same arrangement applies to blocks.

Catalog code blocks use lazy-loaded Shiki with a GitHub light theme and selected
TSX, CSS, JSON, HTML and shell grammars. Tokens render as React text spans, preserving
source text and avoiding raw HTML injection. The original string is copied; plain
code remains visible if highlighting fails. Shiki is a development dependency used
by the catalog; no distributed primitive or registry item imports it.

The read-only project:compare tool compares consumer per-file baseline hashes with
local and target source, identifies transitive additions and reviews package declarations.
It does not apply updates or reconstruct baseline content. See COMPARING.md.
