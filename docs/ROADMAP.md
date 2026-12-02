# Roadmap

Keep this checklist synchronized with completed work and actual validation. All kit
content remains English. Publication and consumer upgrades are deliberate operations.

## Completed: mobile validation

- [x] Verify the new essential components and both corporate blocks at actual mobile widths.
- [x] Check navigation, field layouts, overlays, calendar actions, tables and form feedback.
- [x] Review observed issues: no source changes were needed for the sampled mobile checks.
- [x] Record measured viewport sizes, checks performed and remaining limitations in VALIDATION.md.

Measured layout widths were 333px and 416px. See VALIDATION.md for the exact
coverage and remaining real-device/browser limitations.

## Completed: reusable supplier panels (0.3.0)

- [x] Extract and adapt HorizontalPanels, HorizontalPanelTrigger and HorizontalPanelContent
      from ipsos-supplier-site without modifying the supplier application.
- [x] Preserve expand/collapse controls and draggable divider resizing. The supplier
      currently resizes the right-hand Activity panel at the xl breakpoint; the left
      Project panel supports expand/collapse at lg.
- [x] Review the public API, width constraints, responsive stacking, collapsed focus
      behavior and keyboard resizing before implementation. Document any intentional
      differences from the supplier and confirm product decisions when necessary.
- [x] Include the CSS module dependency in registry distribution and validate an
      independent consumer installation (the collector now follows relative CSS modules and local library imports).
- [x] Add live examples, API contracts, migration notes and source provenance.

Source references: src/components/ui/horizontal-panels.tsx and its CSS module in
ipsos-supplier-site; Projects uses the right-hand resizable Activity panel, and the
subsample workspace uses a collapsible left-hand Project panel. Dragging refers to
the divider interaction that changes panel width. The source also supports dragging
the right divider to the edge to collapse, double-click width reset, and arrow/Home/End
keyboard adjustments.

## Completed: selection controls (0.4.0)

- [x] Replace native panel selectors with the shared Select.
- [x] Unify carets, popup surfaces, option spacing and width/scroll behavior.
- [x] Provide single and multiple selection, each with a searchable variant.
- [x] Add immediate MultiSelect changes, filtered bulk selection and clear controls.
- [x] Extend action menus with checkbox/radio preferences and complete examples.
- [x] Verify keyboard, dialog portals, narrow layouts and independent installation.
- [x] Publish local selection contracts and migration guidance for AI contributors.

## Completed: base application width (0.5.0)

- [x] Adapt supplier width controls with remembered preference and a generic API.
- [x] Include ApplicationShell with the width toggle as the new-project starting composition.
- [x] Document required mount wiring and existing-shell integration for AI contributors.
- [x] Simplify panel controls, move AI access to the footer and collapse sidebar groups.

## Next: publication and project adoption

- [ ] Deferred by the user: prepare the GitHub repository after the destination and access are specified.
- [ ] Deferred by the user: publish the catalog after choosing hosting and its private/public audience.
- [x] Create a local React/Vite project template with the full kit, mounted shell,
      offline AI guides and source-file hashes (0.6.0).
- [x] Record adopted-file hashes with project:create and compare current local/upstream
      source with the read-only project:compare report (0.7.0). Automatic merging remains
      a deliberate manual/AI operation.

## Later additions, based on actual project needs

- [x] Sheet and Accordion (0.8.0), with examples and independent source distribution.
- [x] Reusable grouped navigation with collapsible sections, active links and mobile Sheet (0.9.0).
- [x] DataTable with sorting, selection, pagination and column visibility (0.10.0).
- [x] Single-series bar, line and donut charts with accessible data views (0.10.0).
- Later needs may include server data, virtualization or multi-series charts; define
  those requirements before extending the API.
