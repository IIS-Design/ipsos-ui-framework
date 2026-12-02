# Installation

## Fast path: local project template

From this kit checkout, run npm run project:create -- <new-directory>, then open the
created project and run npm install followed by npm run dev. The full kit, mounted
shell, configuration, offline AI guides and source hashes are included. The destination
must not exist. Read PROJECT-TEMPLATE.md. Existing projects follow selective adoption below.

## Choose a starting point

The current locally prepared kit contains 40 React components and three blocks:
ApplicationShell, FilteredList and EditForm. Use React + TypeScript + Vite for new
simple corporate prototypes. Existing projects keep their framework and routing.

For a new project, start with ApplicationShell and add the controls you need, or
install the full kit. For an existing project, adopt selected items and integrate
page-width controls deliberately into its current shell. Source installation does
not mount components or automatically update another repository.

## Prepare a React project

1. Read AGENTS.md and the consumer repository's instructions. Review package.json
   here for compatible dependency versions. The local catalog requires Node.js 22.12+.
2. Configure React, TypeScript and Tailwind CSS 4. Configure the @ alias to src in
   both TypeScript and the bundler. Use the Tailwind Vite plugin or your framework's
   Tailwind 4 integration.
3. Initialize shadcn with new-york style, CSS variables and matching aliases. Review
   components.json here; preserve an existing consumer's configuration.
4. Start this catalog with npm run dev and use its actual printed origin. The
   following examples assume http://127.0.0.1:5173; replace it if Vite chooses another port.

## Install source

For the complete kit:

```sh
npx shadcn@latest add http://127.0.0.1:5173/r/ipsos-kit.json
```

For the new-project shell and selected controls:

```sh
npx shadcn@latest add http://127.0.0.1:5173/r/application-shell.json
npx shadcn@latest add http://127.0.0.1:5173/r/select.json
```

Each item includes its local dependencies, tokens and theme. The CLI version tested
for independent installations is 4.23.1; latest may resolve to another version.
Review every installation diff, especially shared styles and utils. Do not use
--overwrite blindly in an existing project. No hosted registry is provisioned yet.

## Connect the application

Import src/styles/ui.css once at the entry. It already imports Tailwind and tokens;
consolidate an existing Tailwind entry instead of loading global styles twice.

```tsx
import "./styles/ui.css";
```

For a new project, mount ApplicationShell once around application routes. Use a
project-specific storageKey. See PAGE-LAYOUT.md for a complete example. The shell
includes standard 75rem / full-width layout, remembered preference and a top-right
width toggle hidden below md (48rem / 768px). Keep responsive gutters in both modes.
An existing shell can use PageWidthProvider, PageWidthToggle and PageWidthContent.

Use Select for single selection, Combobox for searchable single selection and
MultiSelect for multiple selection, optionally searchable. MultiSelect changes are
immediate and the list stays open. DropdownMenu is for actions/preferences. Read
SELECTION-CONTROLS.md before adding another dropdown implementation.

Use HorizontalPanels for collapsible supporting regions and supported right-side
resizing. Review PANELS.md for breakpoints, container fallback and keyboard controls.
Its registry entry includes its CSS module and sizing helper. Installing only panels
does not install every control used by the complete catalog example.

## Record the baseline and validate

Copy docs/consumer-manifest.example.json into the consumer as ui-kit.lock.json.
Record the actual source revision, imported file hashes and local customizations,
including transitive files, theme and helpers. Do not invent a commit or release tag:
this kit is currently prepared locally, with no published/tagged release. If adopting
an uncommitted local snapshot, record that limitation and its file hashes explicitly;
establish a verifiable Git baseline before treating it as a normal versioned upgrade.

Add a pointer to this kit's AGENTS.md, AI-WORKFLOWS.md and UPDATING.md in the consumer's
instructions. For offline use, copy the relevant guides and record their version.
Build the consumer and verify keyboard, focus, labels/errors, desktop/mobile layout,
selector portals and width preference. Report checks actually performed.

## Manual source adoption

Copy the selected source and every transitive local import, plus utils.ts and both
stylesheets. Preserve relative CSS-module imports. Install compatible runtime packages
from package.json; the registry declares only the dependencies needed by each item.
Combobox needs cmdk; Calendar and date pickers need react-day-picker v9. Configure
Tailwind 4, connect the application and record provenance as described above.

## Non-React projects

Copy tokens.css and map native styles to its variables. Do not import ui.css without
a Tailwind build or assume React interactions transfer. Record the token baseline.

## Blocks, examples and updates

ApplicationShell is the new-project base. FilteredList and EditForm are optional
compositions with consumer-owned data and services. Each has its own registry item;
read BLOCKS.md for integration responsibilities. Complete examples live in
src/examples/ and compile with the catalog; legacy examples are JSX fragments.

Future upgrades are manual: compare the consumer baseline with the desired source
revision and merge local customizations. Read UPDATING.md, releases.json and the
relevant migration notes. See VALIDATION.md for current installation checks and limits.
