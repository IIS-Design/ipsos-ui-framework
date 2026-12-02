import { useEffect, useState } from "react";
import { ApplicationShell } from "@/components/blocks/application-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function App() {
  const [page, setPage] = useState(() =>
    location.hash === "#about" ? "about" : "home",
  );
  useEffect(() => {
    const update = () => {
      if (location.hash === "#workspace-content") return;
      setPage(location.hash === "#about" ? "about" : "home");
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return (
    <ApplicationShell
      storageKey="__PROJECT_NAME__:full-width"
      activeHref={`#${page}`}
      navigationGroups={[
        {
          id: "workspace",
          label: "Workspace",
          items: [
            { label: "Home", href: "#home" },
            { label: "About", href: "#about" },
          ],
        },
      ]}
    >
      <div
        id="workspace-content"
        tabIndex={-1}
        className="space-y-6 outline-none"
      >
        <Badge variant="outline">Ipsos UI Kit</Badge>
        <h1 className="text-2xl font-semibold">
          {page === "home"
            ? "Your workspace starts here"
            : "Built on a shared foundation"}
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          {page === "home"
            ? "Use this project as the starting point for your next corporate prototype."
            : "This project owns its UI source. The included guides explain adoption, updates and reusable improvements."}
        </p>
        <Card>
          <CardHeader>
            <CardTitle>
              {page === "home" ? "Ready to build" : "Consistent by design"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {page === "home"
                ? "Replace this sample with your application content and use the included components."
                : "Shared colors, controls and layout patterns keep your projects familiar."}
            </p>
            <Button asChild>
              <a href={page === "home" ? "#about" : "#home"}>
                {page === "home" ? "Explore the foundation" : "Back to home"}
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </ApplicationShell>
  );
}
