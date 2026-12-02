import { useState } from "react";
import {
  SiteNavigation,
  MobileNavigation,
  type NavigationGroup,
} from "@/components/ui/site-navigation";
const groups: NavigationGroup[] = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      { label: "Overview", href: "#site-navigation" },
      { label: "Projects", href: "#filtered-list" },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      { label: "Reports", href: "#table" },
      { label: "Administration", href: "#site-navigation", disabled: true },
    ],
  },
];
export default function SiteNavigationExample() {
  const [activeHref, setActiveHref] = useState("#site-navigation");
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-3">
        <MobileNavigation groups={groups} activeHref={activeHref} />
        <p className="text-sm text-muted-foreground">
          Grouped links with an active page and mobile navigation.
        </p>
      </div>
      <div className="max-w-xs rounded-md border bg-card p-4">
        <SiteNavigation
          groups={groups}
          activeHref={activeHref}
          onNavigate={setActiveHref}
        />
      </div>
    </div>
  );
}
