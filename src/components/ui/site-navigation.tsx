"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type NavigationGroup = {
  id: string;
  label: string;
  items: { label: string; href: string; disabled?: boolean }[];
};
export type SiteNavigationProps = {
  groups: NavigationGroup[];
  activeHref: string;
  label?: string;
  className?: string;
  onNavigate?: (href: string) => void;
};

export function SiteNavigation({
  groups,
  activeHref,
  label = "Main navigation",
  className,
  onNavigate,
}: SiteNavigationProps) {
  return (
    <nav aria-label={label} className={cn("min-w-0", className)}>
      <Accordion type="multiple" defaultValue={groups.map((group) => group.id)}>
        {groups.map((group) => (
          <AccordionItem key={group.id} value={group.id} className="border-0">
            <AccordionTrigger className="py-3 text-xs">
              {group.label}
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid gap-1">
                {group.items.map((item) =>
                  item.disabled ? (
                    <span
                      key={item.href}
                      aria-disabled="true"
                      className="rounded-md px-3 py-2 text-sm text-muted-foreground opacity-50"
                    >
                      {item.label}
                    </span>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      aria-current={
                        item.href === activeHref ? "page" : undefined
                      }
                      onClick={() => onNavigate?.(item.href)}
                      className={cn(
                        "rounded-md px-3 py-2 text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                        item.href === activeHref
                          ? "bg-primary/10 font-semibold text-primary"
                          : "text-muted-foreground",
                      )}
                    >
                      {item.label}
                    </a>
                  ),
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </nav>
  );
}
export function MobileNavigation({
  groups,
  activeHref,
  label = "Main navigation",
}: Omit<SiteNavigationProps, "className" | "onNavigate">) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 64rem)");
    const close = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);
  useEffect(() => setOpen(false), [activeHref]);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="size-9 shrink-0 px-0 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-4" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(100%,20rem)]">
        <SheetHeader>
          <SheetTitle className="text-lg font-semibold">Navigation</SheetTitle>
          <SheetDescription className="text-sm text-muted-foreground">
            Browse your workspace.
          </SheetDescription>
        </SheetHeader>
        <SiteNavigation
          groups={groups}
          activeHref={activeHref}
          label={label}
          className="mt-4"
          onNavigate={() => setOpen(false)}
        />
      </SheetContent>
    </Sheet>
  );
}
