import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
export function Alert({
  className,
  variant = "default",
  role = "status",
  ...props
}: ComponentProps<"div"> & {
  variant?: "default" | "destructive" | "success";
}) {
  return (
    <div
      role={role}
      className={cn(
        "grid gap-1 rounded-md border bg-card p-4 text-sm",
        variant === "destructive" && "border-destructive/40 text-destructive",
        variant === "success" && "border-emerald-700/40 text-emerald-800",
        className,
      )}
      {...props}
    />
  );
}
export function AlertTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("font-semibold", className)} {...props} />;
}
export function AlertDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("leading-relaxed", className)} {...props} />;
}
