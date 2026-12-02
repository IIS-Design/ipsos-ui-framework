import { useId, useState } from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function SheetExample() {
  const [side, setSide] = useState<"left" | "right" | "top" | "bottom">(
    "right",
  );
  const [draft, setDraft] = useState("");
  const id = useId();
  return (
    <div className="flex w-full flex-wrap items-end gap-4">
      <Field className="w-48">
        <Label htmlFor={`${id}-side`}>Panel side</Label>
        <Select
          value={side}
          onValueChange={(value) => setSide(value as typeof side)}
        >
          <SelectTrigger id={`${id}-side`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(["right", "left", "top", "bottom"] as const).map((value) => (
              <SelectItem key={value} value={value}>
                {value[0].toUpperCase() + value.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Open project panel</Button>
        </SheetTrigger>
        <SheetContent side={side}>
          <SheetHeader>
            <SheetTitle className="text-lg font-semibold">
              Project details
            </SheetTitle>
            <SheetDescription className="text-sm text-muted-foreground">
              Review supporting information without leaving your workspace.
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-6 py-6">
            <Field>
              <Label htmlFor={`${id}-note`}>Draft note</Label>
              <Input
                id={`${id}-note`}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Add a project note"
              />
            </Field>
            <Field>
              <Label htmlFor={`${id}-status`}>Status</Label>
              <Select defaultValue="active">
                <SelectTrigger id={`${id}-status`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <p className="text-sm text-muted-foreground">
              The draft note stays available when you close and reopen this
              example.
            </p>
          </div>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Close panel</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
