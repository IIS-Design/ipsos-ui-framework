/** Shared flat, 40px text/select/combobox/date-trigger treatment. */
export const formControlStyles =
  "h-10 rounded-md border border-input bg-white px-3 py-2 text-sm text-foreground shadow-none transition-colors placeholder:text-muted-foreground hover:border-slate-400 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-input aria-invalid:border-destructive aria-invalid:ring-destructive/20";

/** Shared choice-control geometry. Keep the caret separate from the value's shrinking area. */
export const choiceTriggerStyles =
  "group flex w-full min-w-0 items-center justify-between gap-2 text-left font-normal";
export const choiceIndicatorStyles =
  "size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180";
export const choiceContentStyles =
  "z-80 overflow-hidden rounded-md border border-input bg-popover text-popover-foreground shadow-md";
export const choiceItemStyles =
  "relative flex min-h-10 w-full min-w-0 items-center gap-2 rounded-sm px-3 py-2 text-sm outline-none hover:bg-accent focus-visible:bg-accent focus-within:bg-accent data-highlighted:bg-accent data-[selected=true]:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50 data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50";
