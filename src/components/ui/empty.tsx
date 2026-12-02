import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
export function Empty({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-md border border-dashed px-6 py-10 text-center",
        className,
      )}
      {...props}
    />
  );
}
export function EmptyTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("text-base font-semibold", className)} {...props} />;
}
export function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("max-w-sm text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
