"use client";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  formControlStyles,
  choiceTriggerStyles,
  choiceIndicatorStyles,
  choiceContentStyles,
  choiceItemStyles,
} from "@/components/ui/form-control";
import {
  filterChoiceOptions,
  toggleChoice,
  toggleVisibleChoices,
  clearEnabledChoices,
  type ChoiceOption,
} from "@/lib/choice-options";
import { cn } from "@/lib/utils";
export type MultiSelectOption = ChoiceOption;
export type MultiSelectProps = {
  options: MultiSelectOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  label: string;
  searchable?: boolean;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};
export function MultiSelect({
  options,
  value,
  onValueChange,
  label,
  searchable = false,
  placeholder = "Select options",
  disabled,
  id,
  className,
  "aria-describedby": describedBy,
  ...aria
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const descriptionId = useId();
  const listRef = useRef<HTMLFieldSetElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  function focusChoices() {
    const first = listRef.current?.querySelector<HTMLButtonElement>(
      '[role="checkbox"]:not(:disabled)',
    );
    (searchRef.current ?? first ?? closeRef.current)?.focus();
  }
  const filtered = filterChoiceOptions(options, query);
  const enabled = filtered.filter((option) => !option.disabled);
  const allVisibleSelected =
    enabled.length > 0 &&
    enabled.every((option) => value.includes(option.value));
  const summary =
    value.length === 0
      ? placeholder
      : value.length === 1
        ? (options.find((option) => option.value === value[0])?.label ??
          value[0])
        : `${value.length} selected`;
  function navigate(event: KeyboardEvent) {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    const items = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="checkbox"]:not(:disabled)',
      ) ?? [],
    );
    if (!items.length) return;
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const index =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : event.key === "ArrowDown"
            ? (current + 1) % items.length
            : (current <= 0 ? items.length : current) - 1;
    event.preventDefault();
    items[index].focus();
  }
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setQuery("");
      }}
    >
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          disabled={disabled}
          aria-label={label}
          aria-describedby={[descriptionId, describedBy]
            .filter(Boolean)
            .join(" ")}
          aria-haspopup="dialog"
          className={cn(formControlStyles, choiceTriggerStyles, className)}
          {...aria}
        >
          <span
            id={descriptionId}
            className={cn(
              "min-w-0 flex-1 truncate",
              !value.length && "text-muted-foreground",
            )}
          >
            {summary}
          </span>
          <ChevronDown aria-hidden="true" className={choiceIndicatorStyles} />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        onOpenAutoFocus={(event) => {
          if (!searchable) {
            event.preventDefault();
            const first = listRef.current?.querySelector<HTMLButtonElement>(
              '[role="checkbox"]:not(:disabled)',
            );
            (first ?? closeRef.current)?.focus();
          }
        }}
        aria-label={`${label} options`}
        className={cn(
          choiceContentStyles,
          "flex max-h-[min(28rem,var(--radix-popover-content-available-height))] w-(--radix-popover-trigger-width) min-w-0 flex-col p-0",
        )}
      >
        {searchable && (
          <div className="flex shrink-0 items-center gap-2 border-b px-3">
            <Search
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            <Input
              ref={searchRef}
              type="search"
              aria-label={`Search ${label.toLowerCase()}`}
              placeholder="Search options…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  listRef.current
                    ?.querySelector<HTMLButtonElement>(
                      '[role="checkbox"]:not(:disabled)',
                    )
                    ?.focus();
                }
              }}
              className="min-w-0 border-0 px-0 hover:border-0 focus-visible:ring-inset focus-visible:ring-offset-0"
            />
          </div>
        )}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b px-2 py-1">
          <span role="status" className="text-xs text-muted-foreground">
            {value.length} selected
          </span>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            disabled={!enabled.length}
            onClick={() => onValueChange(toggleVisibleChoices(value, filtered))}
          >
            {allVisibleSelected ? "Deselect visible" : "Select visible"}
          </Button>
        </div>
        <fieldset
          ref={listRef}
          className="min-h-0 min-w-0 max-h-64 overflow-y-auto p-1"
          onKeyDown={navigate}
        >
          <legend className="sr-only">{label}</legend>
          {filtered.length ? (
            filtered.map((option) => (
              <label
                key={option.value}
                data-disabled={option.disabled || undefined}
                className={cn(
                  choiceItemStyles,
                  "cursor-pointer",
                  value.includes(option.value) && "bg-primary/10 font-medium",
                )}
              >
                <Checkbox
                  checked={value.includes(option.value)}
                  disabled={option.disabled}
                  onCheckedChange={() =>
                    onValueChange(toggleChoice(value, option))
                  }
                />
                <span className="min-w-0 whitespace-normal wrap-break-word">
                  {option.label}
                </span>
              </label>
            ))
          ) : (
            <p className="px-3 py-5 text-sm text-muted-foreground">
              No options found.
            </p>
          )}
        </fieldset>
        <div className="flex shrink-0 justify-end gap-2 border-t bg-popover p-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={
              clearEnabledChoices(value, options).length === value.length
            }
            onClick={() => {
              onValueChange(clearEnabledChoices(value, options));
              focusChoices();
            }}
          >
            Clear selection
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            ref={closeRef}
            onClick={() => setOpen(false)}
          >
            Close
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
