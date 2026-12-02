import {
  PageWidthContent,
  PageWidthProvider,
  PageWidthToggle,
} from "@/components/ui/page-width";

export default function PageWidthExample() {
  return (
    <PageWidthProvider
      storageKey="ipsos-ui-catalog:width-demo"
      standardWidth="28rem"
    >
      <div className="w-full space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Workspace width</h2>
          <PageWidthToggle />
        </div>
        <PageWidthContent className="rounded-md border bg-card p-6">
          <h3 className="font-semibold">Project overview</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Use the top-right button to expand this content and restore its
            standard width.
          </p>
        </PageWidthContent>
      </div>
    </PageWidthProvider>
  );
}
