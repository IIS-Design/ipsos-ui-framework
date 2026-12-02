"use client";
import type { ComponentProps } from "react";
import { DropdownMenu as Primitive } from "radix-ui";
import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  choiceContentStyles,
  choiceItemStyles,
} from "@/components/ui/form-control";
export const DropdownMenu = Primitive.Root;
export const DropdownMenuTrigger = Primitive.Trigger;
export const DropdownMenuGroup = Primitive.Group;
export const DropdownMenuRadioGroup = Primitive.RadioGroup;
export function DropdownMenuContent({
  className,
  align = "end",
  sideOffset = 4,
  collisionPadding = 12,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          choiceContentStyles,
          "max-h-(--radix-dropdown-menu-content-available-height) min-w-48 max-w-[calc(100vw-24px)] overflow-y-auto p-1 text-sm",
          className,
        )}
        {...props}
      />
    </Primitive.Portal>
  );
}
export function DropdownMenuItem({
  className,
  ...props
}: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      className={cn(choiceItemStyles, "justify-start", className)}
      {...props}
    />
  );
}
export function DropdownMenuLabel({
  className,
  ...props
}: ComponentProps<typeof Primitive.Label>) {
  return (
    <Primitive.Label
      className={cn(
        "px-3 py-2 text-xs font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
export function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.CheckboxItem>) {
  return (
    <Primitive.CheckboxItem
      className={cn(choiceItemStyles, "pr-9", className)}
      {...props}
    >
      {children}
      <span className="absolute right-3 grid size-4 place-items-center">
        <Primitive.ItemIndicator>
          <Check aria-hidden="true" className="size-4" />
        </Primitive.ItemIndicator>
      </span>
    </Primitive.CheckboxItem>
  );
}
export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.RadioItem>) {
  return (
    <Primitive.RadioItem
      className={cn(choiceItemStyles, "pr-9", className)}
      {...props}
    >
      {children}
      <span className="absolute right-3 grid size-4 place-items-center">
        <Primitive.ItemIndicator>
          <Circle aria-hidden="true" className="size-2 fill-current" />
        </Primitive.ItemIndicator>
      </span>
    </Primitive.RadioItem>
  );
}
export function DropdownMenuSeparator() {
  return <Primitive.Separator className="my-1 h-px bg-border" />;
}
