# Adopt 0.4.0 from 0.3.0

This release standardizes field selectors and introduces MultiSelect. Existing Select,
Combobox and DropdownMenu export names remain available. The full kit has 34 components.

## Visual and behavioral changes

- Panel example configuration fields use the kit Select instead of native HTML selects.
- Select, Combobox and MultiSelect share a single ChevronDown treatment and matching
  opaque, bounded list surfaces. Long values truncate in triggers and wrap in options.
- Select removes the fixed trigger-height viewport and duplicate popper gap; its list
  follows trigger width and scrolls within available viewport space. sm is now 36px.
- Combobox uses case/accent-insensitive substring matching on label and value rather
  than cmdk's fuzzy ranking. Source order stays stable; reopening clears the query.
  The selected value is included in the trigger's accessible description.
- DropdownMenu uses the same surface/item styling and adds checkbox/radio/group exports.
  Its default side offset changes from 8px to 4px for consistent overlay spacing.
- MultiSelect commits immediately, supports optional search, and keeps its list open.

## Adoption

Read SELECTION-CONTROLS.md. Copy the updated form-control.ts constants and choice-options.ts
helper alongside the affected primitives; the registry includes their dependency closure.
No new npm runtime dependency is required. MultiSelect uses existing Radix primitives.

Review changes to custom list widths, selection colors, fuzzy-search assumptions and
popover offsets. Keep intentional local modifications. Do not overwrite the shared
styles simply to obtain one new component without reviewing the diff.

New complete Select and DropdownMenu examples replace the old catalog fragments.
The Select dialog example also uses Combobox and MultiSelect; those are example
composition dependencies, not required by the Select primitive itself. Source examples
are compiled with the full kit. Supplier and dashboard are unchanged.
