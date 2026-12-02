import { ApplicationShell } from "@/components/blocks/application-shell";

export default function ApplicationShellExample() {
  return (
    <div className="w-full [&_.min-h-dvh]:min-h-0">
      <ApplicationShell
        contentAs="div"
        title="Ipsos workspace"
        activeHref="#application-shell"
        navigationGroups={[
          {
            id: "workspace",
            label: "Workspace",
            items: [
              { label: "Overview", href: "#application-shell" },
              { label: "Projects", href: "#filtered-list" },
            ],
          },
        ]}
        storageKey="ipsos-ui-catalog:shell-demo"
      >
        <h1 className="text-2xl font-semibold">Project overview</h1>
        <p className="mt-3 text-muted-foreground">
          A starting shell with shared page width controls.
        </p>
      </ApplicationShell>
    </div>
  );
}
