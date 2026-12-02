# Sheet and Accordion

Added in 0.8.0. These wrappers use the existing radix-ui dependency and shared kit tokens.
No animation plugin or additional runtime dependency is needed.

## Sheet

Sheet is a Radix Dialog root. Use SheetTrigger asChild with Button to open it, and
SheetContent with side right (default), left, top or bottom. It renders its portal and
overlay. Root open/defaultOpen/onOpenChange support controlled or uncontrolled state.
Keep modal=true (default) for the supported overlay behavior; the built-in dark overlay
is designed for modal use. Do not nest SheetTrigger buttons inside other buttons.

Include SheetTitle and SheetDescription, normally in SheetHeader, to name and describe
the dialog. SheetFooter groups optional actions. SheetClose supports asChild. The built-in
icon is named Close panel and reserves header space. Titles/descriptions accept Radix
props; provide text classes as shown in the complete example. Content accepts Radix
Dialog.Content props, including focus/outside-interaction handlers.

Escape, outside click and close controls dismiss by default. Radix traps modal focus
and restores it to the trigger. Preventing dismissal or implementing save/cancel is a
consumer decision; closing alone does not imply saving or discarding edits. The example
retains its draft note in parent state; uncontrolled inner fields normally remount.

Left/right use available viewport height and at most 28rem width, shrinking to the
viewport on mobile. Top/bottom are at most 90dvh high. Long content scrolls inside the
panel. Preserve the close control, title and access to footer actions when customizing.
Selectors use their higher overlay layer, so a nested menu can open above the sheet.
Validate focus restoration and scrolling in each host layout, especially virtual keyboards.
The sheet stays opaque and uses the kit's neutral border and existing overlay shadow.

Use HorizontalPanels for persistent split supporting regions; use Sheet for temporary
modal supporting content. Neither primitive supplies business permissions or server saves.

## Accordion

Accordion wraps the Radix root and requires type single or multiple. Single mode uses
string value/defaultValue and supports collapsible to allow every item closed. Multiple
mode uses string[] value/defaultValue. onValueChange supports controlled state.

AccordionItem needs a unique value; disabled prevents interaction. AccordionTrigger
renders a semantic heading containing a button, with a trailing decorative caret. Its
children should be a label, not nested interactive controls. AccordionContent exposes
Radix content props and a padded content body; keep heading hierarchy appropriate for
the page (the Radix Header default is h3; customize the wrapper if a different hierarchy
is required). ArrowUp/Down and Home/End move among enabled triggers; Enter/Space toggle.
The default layout is vertical. Do not set horizontal orientation without adapting styles.

Single and multiple examples include disabled choices. Content is removed when closed
unless forceMount is explicitly used; consumers own form state that must survive closing.
Do not hide the sole route to a required action without a clear accessible trigger.

## Install and verify

Use /r/sheet.json or /r/accordion.json. New full-kit projects include both. Complete
examples are in src/examples/sheet.tsx and src/examples/accordion.tsx. Installing Sheet
alone does not include the additional form controls in its catalog example.
Review keyboard, visible labels, focus, nested selectors and mobile width/scroll behavior.
Read VALIDATION.md for actual checks and remaining limits; no formal audit is implied.
