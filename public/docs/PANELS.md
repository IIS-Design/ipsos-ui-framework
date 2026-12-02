# Horizontal panels

Added in 0.3.0. Adapted from the supplier's shared panel implementation without
changing that application. This is a two-pane layout with one collapsible side panel;
dragging changes its width. It does not reorder panels or persist layout across reloads.

## Public API

- HorizontalPanels: children (main content), panel (supporting content), side (left or
  right) and label are required. breakpoint is lg (1024px, default) or xl (1280px).
  resizable defaults to false. className customizes the root.
- HorizontalPanelTrigger: renders an icon Button named Collapse/Expand [label] panel.
  Place at least one trigger in the main content, outside the collapsible panel, so
  reopening is always possible. It accepts className and connects through context.
- HorizontalPanelContent: optional main-content wrapper, with className support.
  Adds a left border and padding while its related panel is expanded in split layout.
  The left/context example demonstrates its intended use.

Use a unique, meaningful label for each layout. Existing forms, tables or tabs can be
placed inside either region. Consumer-owned children keep their state when collapsed.
Avoid nesting the only reopen trigger inside the panel it controls.

## Supported variants

| Variant         | Configuration                        | Default width | Behavior                                 |
| --------------- | ------------------------------------ | ------------- | ---------------------------------------- |
| Project context | side=left, breakpoint=lg             | 320px         | Expand/collapse                          |
| Activity        | side=right, breakpoint=xl, resizable | 340px         | Expand/collapse and drag/keyboard resize |

These are the supplier configurations. Non-resizable left/right panels also support
either breakpoint. Drag resizing is enabled only for right + xl, matching the supplier;
other resizable combinations behave as fixed-width collapsible panels.

## Resize controls

- Drag the vertical separator to adjust the right panel.
- Drag it into the last 24px at the right edge to collapse. Reopening restores the
  width from before that drag, subject to available-space constraints.
- Double-click the separator to reset to 340px (clamped to current limits).
- ArrowLeft grows by 16px; ArrowRight shrinks by 16px. Shift changes the step to 40px.
- Home chooses the minimum; End chooses the maximum. Enter collapses the panel.
- The separator exposes its current pixel width and limits to assistive technology.

Minimum side width is 280px. The maximum is the smaller of 55% of the root width
and the space remaining after reserving 384px of main content plus the 24px divider.
A requested width is retained in memory; the displayed width clamps when space shrinks.
No localStorage, cookie or cross-page persistence is provided.

## Responsive and focus behavior

Below the selected viewport breakpoint, regions stack in source order (left panel
first; right panel last), remain expanded for interaction, and resize/toggle controls
are hidden. They also stack if the containing layout is too narrow for the main-content
reserve: 688px for the resizable configuration, 728px for fixed left and 748px for fixed
right. This handles narrow embedded layouts even inside a wide viewport.

A collapsed split panel remains mounted but is hidden and inert. Its inputs cannot
receive keyboard focus. Collapsing from the separator or from inside the panel restores
focus to a main-content trigger, with a focusable main container as fallback. The
expanded/collapsed preference survives temporary responsive stacking within the mount.

## Changes from the supplier source

- Preserved the original export names, supported supplier configurations, widths,
  drag-to-edge collapse, double-click reset and keyboard resizing.
- Counted the divider in available-space limits and added container-width fallback.
- Made collapsed content explicitly inert and restored focus when collapse originates
  inside the hidden region; added Enter as the separator's collapse command.
- Removed the divider's negative external margins, keeping its hit target inside the
  reusable component. The same neutral border and primary focus/hover colors remain.
- Added className support; no supplier data, services or route-specific logic is included.

## Installation

Install /r/horizontal-panels.json using the normal adoption workflow. Its dependency
closure includes Button, utils.ts, panel-sizing.ts, both theme files and the relative
horizontal-panels.module.css. The CSS file uses the registry's @ui/ target placeholder
so it installs alongside the component according to components.json aliases.

Import only the usual global ui.css entry. The component imports its own CSS module.
Preserve that relative import when moving source. The complete example appears in
src/examples/horizontal-panels.tsx and the catalog's Usage example tab; the Source code
tab includes both the component and CSS. The complete catalog example also uses
Input, Label and Badge; adopt those items separately when installing only the panel.
Resize the browser or embed the layout in a narrow container to review stacking.
Record all adopted files in ui-kit.lock.json.

See MIGRATING-0.3.md for compatibility and VALIDATION.md for checks actually performed.

### Header placement

Place a left panel trigger before the main heading, aligned to the left. Place a
right panel trigger after the heading, aligned to the right. For the left variant,
wrap both the header and body in HorizontalPanelContent so its vertical border
starts at the top of the main region. Collapsing removes that border and inset.
