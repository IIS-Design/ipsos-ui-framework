"use client";
import type { ComponentProps } from "react";
import { Progress as Primitive } from "radix-ui";
import { cn } from "@/lib/utils";
export function Progress({
  className,
  value = 0,
  max = 100,
  ...props
}: ComponentProps<typeof Primitive.Root>) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue =
    value === null
      ? null
      : Math.min(safeMax, Math.max(0, Number.isFinite(value) ? value : 0));
  return (
    <Primitive.Root
      max={safeMax}
      value={safeValue}
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-muted",
        className,
      )}
      {...props}
    >
      <Primitive.Indicator
        className={cn(
          "h-full bg-primary transition-transform",
          safeValue === null && "w-1/3 animate-pulse",
        )}
        style={
          safeValue === null
            ? undefined
            : {
                transform: `translateX(-${100 - (safeValue / safeMax) * 100}%)`,
              }
        }
      />
    </Primitive.Root>
  );
}
