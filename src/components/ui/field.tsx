import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
export function Field({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("grid min-w-0 content-start gap-2", className)}
      {...props}
    />
  );
}
export function FieldDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...props} />
  );
}
export function FieldGroup({
  className,
  ...props
}: ComponentProps<"fieldset">) {
  return (
    <fieldset className={cn("grid min-w-0 gap-5", className)} {...props} />
  );
}
