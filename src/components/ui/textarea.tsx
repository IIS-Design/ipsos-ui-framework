import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { formControlStyles } from "@/components/ui/form-control";
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        formControlStyles,
        "flex h-auto min-h-28 w-full resize-y",
        className,
      )}
      {...props}
    />
  );
}
