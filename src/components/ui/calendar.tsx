"use client";
import { DayPicker, type DayPickerProps } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
export type CalendarProps = DayPickerProps;
export function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "relative w-fit max-w-full rounded-md bg-card p-3 text-sm",
        className,
      )}
      classNames={{
        months: "flex flex-wrap gap-4",
        month: "w-63",
        month_caption: "flex h-9 items-center justify-center font-semibold",
        caption_label: "text-sm",
        nav: "absolute inset-x-3 top-3 flex justify-between",
        button_previous:
          "grid size-8 place-items-center rounded-md hover:bg-muted aria-disabled:opacity-40",
        button_next:
          "grid size-8 place-items-center rounded-md hover:bg-muted aria-disabled:opacity-40",
        month_grid: "w-full border-collapse",
        weekdays: "",
        weekday: "h-8 w-9 text-xs font-normal text-muted-foreground",
        day: "size-9 p-0 text-center [&[data-selected=true]>button]:bg-primary [&[data-selected=true]>button]:text-primary-foreground",
        day_button:
          "grid size-9 place-items-center rounded-md text-sm hover:bg-muted focus-visible:relative focus-visible:z-10 disabled:opacity-35",
        today:
          "font-semibold [&>button]:ring-1 [&>button]:ring-inset [&>button]:ring-border",
        outside: "text-muted-foreground opacity-60",
        disabled: "opacity-40",
        hidden: "invisible",
        range_middle:
          "rounded-none bg-accent [&[data-selected=true]>button]:bg-accent! [&[data-selected=true]>button]:text-foreground!",
        range_start: "rounded-l-md bg-accent",
        range_end: "rounded-r-md bg-accent",
        footer: "mt-3 text-xs text-muted-foreground",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className }) =>
          orientation === "left" ? (
            <ChevronLeft
              aria-hidden="true"
              className={cn("size-4", className)}
            />
          ) : (
            <ChevronRight
              aria-hidden="true"
              className={cn("size-4", className)}
            />
          ),
        ...components,
      }}
      {...props}
    />
  );
}
