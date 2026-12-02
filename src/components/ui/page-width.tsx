"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type CSSProperties,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Expand, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const changeEvent = "ipsos-ui:page-width-change";
const memory = new Map<string, boolean>();
const memoryOnly = new Set<string>();
const WidthContext = createContext<{
  wide: boolean;
  toggle: () => void;
} | null>(null);

/** One provider per application shell; give each application its own storage key. */
export function PageWidthProvider({
  children,
  storageKey = "ipsos-ui:full-width",
  standardWidth = "75rem",
}: {
  children: ReactNode;
  storageKey?: string;
  standardWidth?: string;
}) {
  const read = useCallback(() => {
    if (!memoryOnly.has(storageKey)) {
      try {
        return window.localStorage.getItem(storageKey) === "true";
      } catch {
        /* Fall back to the current session when storage is unavailable. */
      }
    }
    return memory.get(storageKey) ?? false;
  }, [storageKey]);
  const subscribe = useCallback(
    (notify: () => void) => {
      const onStorage = (event: StorageEvent) => {
        if (event.key === storageKey || event.key === null) notify();
      };
      window.addEventListener(changeEvent, notify);
      window.addEventListener("storage", onStorage);
      return () => {
        window.removeEventListener(changeEvent, notify);
        window.removeEventListener("storage", onStorage);
      };
    },
    [storageKey],
  );
  const wide = useSyncExternalStore(subscribe, read, () => false);
  function toggle() {
    const next = !read();
    memory.set(storageKey, next);
    try {
      window.localStorage.setItem(storageKey, String(next));
    } catch {
      memoryOnly.add(storageKey);
    }
    window.dispatchEvent(new Event(changeEvent));
  }
  return (
    <WidthContext.Provider value={{ wide, toggle }}>
      <div
        className="contents"
        style={
          { "--page-max-width": wide ? "100%" : standardWidth } as CSSProperties
        }
      >
        {children}
      </div>
    </WidthContext.Provider>
  );
}

export function PageWidthToggle({ className }: { className?: string }) {
  const context = useContext(WidthContext);
  if (!context) return null;
  const Icon = context.wide ? Minimize2 : Expand;
  const label = context.wide ? "Restore standard width" : "Use full width";
  return (
    <Button
      type="button"
      size="sm"
      variant="ghost"
      className={cn("hidden size-8 shrink-0 px-0 md:inline-flex", className)}
      onClick={context.toggle}
      aria-label={label}
      title={label}
      aria-pressed={context.wide}
    >
      <Icon aria-hidden="true" className="size-4" />
    </Button>
  );
}

/** Apply the provider's maximum width while retaining responsive page gutters. */
export function PageWidthContent({
  className,
  style,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full min-w-0", className)}
      style={{ maxWidth: "var(--page-max-width, 75rem)", ...style }}
      {...props}
    />
  );
}
