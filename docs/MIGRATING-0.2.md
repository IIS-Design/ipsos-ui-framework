# Adopt 0.2.0 from 0.1.0

This is an additive local release. Existing 0.1.0 primitive APIs and theme defaults
are unchanged. The full ipsos-kit item now also contains the two optional blocks.
To keep a smaller footprint, install individual components or blocks instead.

## Additions

Textarea, Label, Field, Tooltip, Alert, Empty, Spinner, Progress, Pagination,
Combobox, Calendar and Date picker (including DateRangePicker). Read ESSENTIALS.md.
New blocks: FilteredList and EditForm. Read BLOCKS.md.

## Dependencies and registry

Combobox uses cmdk. Calendar and date pickers use react-day-picker v9. Individual
registry entries now declare only their actual runtime dependency closure, including
compatible ranges from package.json. React and Tailwind 4 remain prerequisites.
The registry index embeds source content as well as item endpoints for CLI validation.

The single-date/range API is newly introduced; it is not a drop-in replacement for
the supplier's date-range control, which was never part of version 0.1.0. It uses Date
objects rather than supplier-specific strings and presets.

## Existing consumers

Read UPDATING.md and compare against the exact recorded baseline. Do not reinstall
the full kit over customized components simply to get one new control. When installing
an individual new component, review the shared utils and stylesheet entries too.
Existing component source has not been redesigned. No dashboard/supplier migration
is included. Record new dependencies, selected files and per-file hashes.

## Verify in a disposable consumer

Run npm run registry:build, start the local catalog, then use its actual printed origin:

```sh
node scripts/verify-consumer.mjs http://127.0.0.1:5173
```

The script creates a new OS temporary directory, runs shadcn 4.23.1 add, verifies
expected files and compiles a standalone React/Vite app with all new examples and
both blocks. It requires npm registry access and intentionally retains the temporary
project for inspection. It never modifies existing applications. Pass an optional
item name as the third argument to test an isolated registry entry instead.
