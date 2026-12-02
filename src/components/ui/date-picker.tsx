"use client";
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import type { DateRange, Matcher } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formControlStyles } from "@/components/ui/form-control";
import { cn } from "@/lib/utils";
export type { DateRange } from "react-day-picker";
const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
type CommonProps = {
  label: string;
  id?: string;
  disabled?: boolean;
  disabledDates?: Matcher | Matcher[];
  placeholder?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};
export type DatePickerProps = CommonProps & {
  value?: Date;
  onValueChange: (value: Date | undefined) => void;
};
export function DatePicker({
  value,
  onValueChange,
  label,
  placeholder = "Select a date",
  disabled,
  disabledDates,
  id,
  ...aria
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          disabled={disabled}
          aria-label={`${label}: ${value ? formatDate(value) : placeholder}`}
          className={cn(
            formControlStyles,
            "w-full justify-between font-normal",
          )}
          {...aria}
        >
          {value ? formatDate(value) : placeholder}
          <CalendarDays
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent aria-label={label} className="w-auto p-0">
        <Calendar
          mode="single"
          selected={value}
          defaultMonth={value}
          onSelect={(date) => {
            onValueChange(date);
            setOpen(false);
          }}
          disabled={disabledDates}
          autoFocus
        />
        <div className="sticky bottom-0 flex justify-end border-t bg-popover p-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={!value}
            onClick={() => {
              onValueChange(undefined);
              setOpen(false);
            }}
          >
            Clear date
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
export type DateRangePickerProps = CommonProps & {
  value?: DateRange;
  onValueChange: (value: DateRange | undefined) => void;
};
export function DateRangePicker({
  value,
  onValueChange,
  label,
  placeholder = "Select a date range",
  disabled,
  disabledDates,
  id,
  ...aria
}: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange | undefined>(value);
  const text = value?.from
    ? `${formatDate(value.from)}${value.to ? ` – ${formatDate(value.to)}` : " onward"}`
    : placeholder;
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(value);
        setOpen(next);
      }}
    >
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          disabled={disabled}
          aria-label={`${label}: ${text}`}
          className={cn(
            formControlStyles,
            "w-full justify-between gap-2 font-normal",
          )}
          {...aria}
        >
          <span className="truncate">{text}</span>
          <CalendarDays
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent aria-label={label} className="w-auto p-0">
        <p className="px-3 pt-3 text-xs text-muted-foreground">
          Select a start date, then an end date.
        </p>
        <Calendar
          mode="range"
          selected={draft}
          defaultMonth={value?.from}
          onSelect={setDraft}
          disabled={disabledDates}
          excludeDisabled
          autoFocus
        />
        <p role="status" className="px-3 pb-3 text-xs text-muted-foreground">
          {draft?.from
            ? `${formatDate(draft.from)}${draft.to ? ` – ${formatDate(draft.to)}` : " — choose an end date"}`
            : "No dates selected"}
        </p>
        <div className="sticky bottom-0 z-10 flex flex-wrap justify-end gap-2 border-t bg-popover p-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={!value?.from}
            onClick={() => {
              onValueChange(undefined);
              setOpen(false);
            }}
          >
            Clear dates
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={!draft?.from || !draft?.to}
            onClick={() => {
              onValueChange(draft);
              setOpen(false);
            }}
          >
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
