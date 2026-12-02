# Selection controls and dropdown menus

## Choose the control by task

| Task                                       | Component              | Selection                              | Search              | Commit behavior                            |
| ------------------------------------------ | ---------------------- | -------------------------------------- | ------------------- | ------------------------------------------ |
| Choose one value from a short list         | Select                 | Single                                 | Keyboard typeahead  | Commits and closes                         |
| Find one value in a longer list            | Combobox               | Single                                 | Visible text filter | Commits and closes                         |
| Choose several values                      | MultiSelect            | Multiple                               | Off by default      | Immediate; stays open                      |
| Find and choose several values             | MultiSelect searchable | Multiple                               | Visible text filter | Immediate; stays open                      |
| Execute actions or change menu preferences | DropdownMenu           | Actions; optional checkbox/radio items | Keyboard typeahead  | Action closes; checkbox example stays open |

Use a field selector for application data and DropdownMenu for actions/preferences.
Do not turn a field into an action menu just to obtain checkbox behavior. The
multi-selector uses a named dialog with a checkbox group, not a single-select listbox
with inaccurate multi-select semantics.

## Shared visual contract

- Default triggers are flat, 40px high, with semantic input border, foreground text
  and white background. Labels remain outside the trigger.
- One decorative ChevronDown sits at the trailing edge, 16px wide with 12px control
  padding. The value can shrink/truncate; the caret cannot shrink or overlap it.
  It rotates when open. Do not stack a browser-native arrow under a custom caret.
- Lists are opaque white/popover surfaces with the input border, small radii, one
  overlay shadow, explicit hover/focus states and visible selection indicators.
- Field list widths follow the trigger and respect viewport collision padding. Long
  option labels wrap; long lists scroll inside bounded viewports. Disabled options
  remain identifiable and non-interactive. Check indicators reserve their own space.
- Portals prevent clipping by surrounding cards/panels. Selector/menu surfaces share
  the overlay layer above dialogs. Confirm focus and positioning in each host layout.
- Use Select for kit examples and application controls. A native select needs an
  explicit product reason: browser-owned option lists cannot follow the full kit skin.

## MultiSelect API

Required: options, value (string[]), onValueChange and label. Options have unique,
non-empty value, label and optional disabled. Optional: searchable (false), placeholder,
disabled, id, className, aria-invalid and aria-describedby.

Selections update immediately and the list stays open. Space toggles a focused
checkbox; ArrowUp/Down and Home/End move between enabled choices. With search visible,
ArrowDown moves from the search input into the results. Tab remains available for
normal navigation to the options and footer controls. Escape, outside click and Close
dismiss without undoing choices; there is no draft or Apply/Cancel step.

Select visible acts on the currently filtered enabled options. If all are already
selected, Deselect visible removes only those options. Choices outside the search
filter are preserved. Clear selection removes enabled choices; preselected disabled
choices are preserved. Disabled options cannot be toggled by bulk operations.

The trigger shows one selected label or an N selected summary; its accessible description
also exposes that summary. Multiple checkboxes never appear as nested buttons inside
another button. A selected item can be unselected by toggling it again.

Search in Combobox and MultiSelect matches labels and values, case- and accent-
insensitively, while preserving source order. Reopening resets the search query.
No remote fetching, virtualization, option creation or async loading is implied.
Consumers own those behaviors and validation. Controlled value arrays must be unique.

## Select and Combobox

Select retains its compound Radix API, including groups, labels, separators and disabled
items. Default content position is popper and follows trigger width. Size sm is 36px;
default remains 40px. A disabled or aria-invalid trigger keeps the same geometry.

Combobox retains its string value/onValueChange API and now shares caret, menu geometry,
filtering and selected-label styling. It is a button opening a dialog with cmdk's
search combobox/listbox. Its field label is the trigger name, and current value plus
optional help text are connected through aria-describedby.

## DropdownMenu

Existing exports remain available. Added DropdownMenuGroup, DropdownMenuLabel,
DropdownMenuCheckboxItem, DropdownMenuRadioGroup and DropdownMenuRadioItem. Checkbox
menus can stay open with onSelect(event => event.preventDefault()); this is explicit
in the complete example. Radio and checkbox indicators reserve trailing space.

## Examples and verification

The catalog exposes grouped/basic Select, long labels with scrolling, disabled and
invalid states, Combobox filtering, MultiSelect with and without search, empty options,
and action-menu checkbox/radio preferences. The Select example also includes controls
inside a dialog to exercise portalled surfaces and focus return.

All corresponding complete modules live under src/examples/. The panel example now
uses kit Select for its panel configuration field; resize the browser/container to
review responsive stacking. Read VALIDATION.md for actual checks;
read MIGRATING-0.4.md before updating an existing consumer.
