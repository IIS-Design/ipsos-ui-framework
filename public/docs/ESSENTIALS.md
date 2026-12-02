# Essential component contracts

Added in 0.2.0. These APIs are specific to this kit; inspect the source rather than
assuming every upstream shadcn prop is supported. All examples in src/examples/
are complete React modules and are compiled with the catalog.

## Forms

- Textarea accepts native textarea props. It shares the 40px control treatment but
  has a multiline minimum height. Supply a visible Label and optional descriptions.
- Label accepts native label props. Set htmlFor to the control id.
- Field is a layout div, not an automatic form binding. FieldDescription renders a
  paragraph; FieldGroup renders a fieldset. Use legend for a related group. Explicitly
  connect help/error ids with aria-describedby and set aria-invalid when applicable.
- Combobox is controlled: options, value, onValueChange and label are required.
  Options have value, label and optional disabled. Option values must be unique.
  id, disabled, placeholder, aria-invalid and aria-describedby are supported.
  The visible trigger opens a dialog containing cmdk's searchable combobox/listbox.
  Typing filters, arrow keys move, Enter selects and Escape dismisses. Provide a
  visible Label for the trigger. This initial API is single-select, without creation
  of new options, remote fetching or virtualization.

## Dates

- Calendar accepts React DayPicker v9 DayPickerProps. Its styling uses kit tokens.
  mode can be single, multiple or range; use the corresponding selected/onSelect
  types. Selection, month navigation and keyboard handling are supplied by DayPicker.
- DatePicker requires label and onValueChange; value is Date or undefined. It also
  accepts id, disabled, disabledDates (DayPicker Matcher), placeholder and error/help
  ARIA props. Selecting a date commits and closes; Clear date commits undefined.
- DateRangePicker uses DateRange or undefined. Opening resets the draft from the
  controlled value. Apply commits a complete draft; Cancel, Escape or outside click
  discard it. Clear dates commits undefined. A same-day range is valid. Disabled
  dates cannot form part of a selected range. Selection is a calendar-date interaction;
  API serialization and timezone rules belong to each consumer. Do not serialize a
  local calendar date with toISOString without considering its timezone semantics.
- Locale defaults to English. Consumers may customize Calendar; the higher-level
  picker labels and formatted dates currently remain English.

## Feedback

- Alert accepts variant default, success or destructive. Its default role is status;
  use role=alert for urgent dynamically inserted errors. AlertTitle and
  AlertDescription provide structure. Do not convey status through color alone.
- Empty, EmptyTitle and EmptyDescription compose a static empty state. Add a relevant
  action from the consumer. Empty does not automatically announce filter changes;
  announce result counts in a nearby status region.
- Spinner has a visible label (default Loading), role=status and a decorative icon.
  Motion stops with the existing reduced-motion rule. Avoid duplicate announcements.
- Progress accepts Radix Progress props. Supply aria-label or aria-labelledby.
  value is clamped to 0..max; null is indeterminate. max defaults to 100. Put a visible
  percentage nearby when users need to read the exact value.

## Navigation and assistance

- Pagination requires page (one-based), pageCount and onPageChange. It supports
  disabled and label. Invalid/out-of-range page values are clamped for presentation;
  the consumer owns page state and data. Use pageCount=1 for empty sets and hide the
  navigation if the empty state already provides enough context.
- TooltipProvider wraps Tooltip/TooltipTrigger/TooltipContent. Use asChild on the
  trigger when wrapping Button. Tooltips are supplementary; icon buttons still need
  accessible names. Do not put forms or required instructions inside a tooltip.

## Integration checks

Check visible labels, focus, error associations, disabled states and responsive
layouts in the consuming application. These components do not constitute an audited
accessibility certification. Read VALIDATION.md for checks actually performed.

## Selection controls (0.4.0)

MultiSelect provides immediate multiple selection with optional search. Select,
Combobox and MultiSelect share caret and list treatments. Read SELECTION-CONTROLS.md
for the full matrix, interactions and API; read MIGRATING-0.4.md for changes to search.

## Disclosure and edge panels (0.8.0)

Sheet provides a modal edge overlay with left/right/top/bottom placement and dialog
focus behavior. Accordion provides single/multiple expansion and disabled items.
Read DISCLOSURES.md for exported APIs, state lifecycle and integration checks.

## Data display (0.10.0)

DataTable supplies generic client-side sorting, selection, pagination and column
visibility. BarChart, LineChart and DonutChart use responsive SVG and a readable
data table. Read DATA-DISPLAY.md for API/state contracts and supported dataset sizes.
