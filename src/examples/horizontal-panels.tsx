import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Field } from "@/components/ui/field";
import { useId, useState } from "react";
import {
  HorizontalPanels,
  HorizontalPanelTrigger,
  HorizontalPanelContent,
} from "@/components/ui/horizontal-panels";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export default function HorizontalPanelsExample() {
  const [example, setExample] = useState<"right" | "left">("right");
  const id = useId();
  return (
    <div className="w-full space-y-5">
      <div className="grid w-full gap-4 sm:max-w-md">
        <Field>
          <Label htmlFor={`${id}-example`}>Panel example</Label>
          <Select
            value={example}
            onValueChange={(value) => setExample(value as "right" | "left")}
          >
            <SelectTrigger id={`${id}-example`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="right">Right · resizable activity</SelectItem>
              <SelectItem value="left">Left · project context</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </div>
      <HorizontalPanels
        key={example}
        side={example}
        breakpoint={example === "right" ? "xl" : "lg"}
        resizable={example === "right"}
        label={example === "right" ? "Activity" : "Project"}
        panel={
          <div className="space-y-4 rounded-md border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold">
                {example === "right" ? "Activity" : "Project context"}
              </h3>
              <Badge variant="outline">Live</Badge>
            </div>
            <Label htmlFor={`${id}-note`}>Panel note</Label>
            <Input
              id={`${id}-note`}
              placeholder="Your draft stays when collapsed"
            />
            <p className="text-sm text-muted-foreground">
              Brand tracking · United Kingdom
            </p>
            <div className="border-t pt-4 text-sm">
              <p className="font-medium">Latest update</p>
              <p className="mt-1 text-muted-foreground">
                The project is ready for review.
              </p>
            </div>
          </div>
        }
      >
        {example === "left" ? (
          <HorizontalPanelContent>
            <div className="flex items-center gap-3 pb-4">
              <HorizontalPanelTrigger />
              <h2 className="text-lg font-semibold">Project workspace</h2>
            </div>
            <WorkspaceContent />
          </HorizontalPanelContent>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3 pb-4">
              <h2 className="text-lg font-semibold">Project workspace</h2>
              <HorizontalPanelTrigger />
            </div>
            <WorkspaceContent />
          </>
        )}
      </HorizontalPanels>
    </div>
  );
}
function WorkspaceContent() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Keep the main task in view and supporting information close at hand.
      </p>
      <div className="grid gap-3">
        <div className="rounded-md border bg-card p-4">
          <h3 className="text-sm font-semibold">Brand tracking</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Research overview and project details.
          </p>
        </div>
        <div className="rounded-md border bg-card p-4">
          <h3 className="text-sm font-semibold">Customer experience</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Team progress and upcoming milestones.
          </p>
        </div>
      </div>
    </div>
  );
}
