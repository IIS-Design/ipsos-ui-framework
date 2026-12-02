"use client";

import {
  SiteNavigation,
  MobileNavigation,
  type NavigationGroup,
} from "@/components/ui/site-navigation";

import type { ReactNode } from "react";
import {
  PageWidthProvider,
  PageWidthContent,
  PageWidthToggle,
} from "@/components/ui/page-width";

/** Default starting shell for new Ipsos projects. Mount once, around the router. */
export function ApplicationShell({
  children,
  title = "Ipsos",
  navigation,
  navigationGroups,
  activeHref = "",
  storageKey = "ipsos-ui:full-width",
  contentAs: Content = "main",
}: {
  children: ReactNode;
  title?: string;
  navigation?: ReactNode;
  navigationGroups?: NavigationGroup[];
  activeHref?: string;
  storageKey?: string;
  contentAs?: "main" | "div";
}) {
  return (
    <PageWidthProvider storageKey={storageKey}>
      <div className="min-h-dvh bg-background text-foreground">
        <header className="border-b">
          <PageWidthContent className="flex min-h-16 items-center gap-4 px-4 sm:px-6">
            {navigationGroups?.length ? (
              <MobileNavigation
                groups={navigationGroups}
                activeHref={activeHref}
              />
            ) : null}
            <span className="text-lg font-semibold">{title}</span>
            {navigation}
            <div className="ml-auto">
              <PageWidthToggle />
            </div>
          </PageWidthContent>
        </header>
        <PageWidthContent className="flex items-start">
          {navigationGroups?.length ? (
            <aside className="hidden w-60 shrink-0 self-stretch border-r px-4 py-6 lg:block">
              <SiteNavigation
                groups={navigationGroups}
                activeHref={activeHref}
              />
            </aside>
          ) : null}
          <Content className="w-full min-w-0 px-4 py-6 sm:px-6">
            {children}
          </Content>
        </PageWidthContent>
      </div>
    </PageWidthProvider>
  );
}
