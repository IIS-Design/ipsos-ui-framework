"use client";
import { useId, useState } from "react";
import { Command } from "cmdk";
import { Check, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { filterChoiceOptions, type ChoiceOption } from "@/lib/choice-options";
import { cn } from "@/lib/utils";
export type ComboboxOption = ChoiceOption;
export type ComboboxProps = {
  options: ComboboxOption[];
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  className?: string;
};
export function Combobox({
  options,
  value,
  onValueChange,
  label,
  placeholder = "Select an option",
  disabled,
  id,
  className,
  "aria-describedby": describedBy,
  ...aria
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const descriptionId = useId();
  const selectedLabel =
    options.find((option) => option.value === value)?.label || placeholder;
  const filtered = filterChoiceOptions(options, query);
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
              !value && "text-muted-foreground",
            )}
          >
            {selectedLabel}
          </span>
          <ChevronDown aria-hidden="true" className={choiceIndicatorStyles} />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className={cn(
          choiceContentStyles,
          "flex max-h-[min(28rem,var(--radix-popover-content-available-height))] w-(--radix-popover-trigger-width) min-w-0 flex-col p-0",
        )}
        aria-label={`${label} options`}
      >
        <Command
          label={label}
          loop
          shouldFilter={false}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex shrink-0 items-center gap-2 border-b px-3">
            <Search
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            <Command.Input
              value={query}
              onValueChange={setQuery}
              aria-label={`Search ${label.toLowerCase()}`}
              placeholder="Search options…"
              className="h-10 min-w-0 w-full bg-transparent text-sm outline-none"
            />
          </div>
          <Command.List className="min-h-0 max-h-64 flex-1 overflow-y-auto p-1">
            <Command.Empty className="px-3 py-5 text-sm text-muted-foreground">
              No options found.
            </Command.Empty>
            {filtered.map((option) => (
              <Command.Item
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                onSelect={() => {
                  onValueChange(option.value);
                  setOpen(false);
                }}
                className={cn(
                  choiceItemStyles,
                  "cursor-pointer justify-between",
                  value === option.value && "bg-primary/10 font-medium",
                )}
              >
                <span className="min-w-0 whitespace-normal wrap-break-word">
                  {option.label}
                </span>
                <span className="flex size-4 shrink-0 items-center justify-center">
                  {value === option.value && (
                    <Check aria-hidden="true" className="size-4" />
                  )}
                </span>
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
