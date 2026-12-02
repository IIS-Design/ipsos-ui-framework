import { useState } from "react";
import {
  FilteredList,
  type ListRecord,
} from "@/components/blocks/filtered-list";
import { EditForm } from "@/components/blocks/edit-form";
import { Checkbox } from "@/components/ui/checkbox";
const records: ListRecord[] = [
  {
    id: "1",
    name: "Brand tracking",
    market: "United Kingdom",
    status: "Active",
  },
  { id: "2", name: "Customer experience", market: "France", status: "Pending" },
  { id: "3", name: "Market understanding", market: "Germany", status: "Draft" },
  {
    id: "4",
    name: "Product concept review",
    market: "Argentina",
    status: "Active",
  },
  { id: "5", name: "Retail experience", market: "Brazil", status: "Active" },
  {
    id: "6",
    name: "Service quality",
    market: "United Kingdom",
    status: "Pending",
  },
  { id: "7", name: "Usage and attitudes", market: "France", status: "Draft" },
];
export function FilteredListDemo() {
  return <FilteredList records={records} pageSize={3} />;
}
export function EditFormDemo() {
  const [simulateError, setSimulateError] = useState(false);
  return (
    <div className="w-full space-y-6">
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        <Checkbox
          checked={simulateError}
          onCheckedChange={(value) => setSimulateError(value === true)}
        />
        Simulate a failed save
      </label>
      <EditForm
        initialValues={{
          name: "Brand tracking",
          email: "team@example.com",
          notes: "",
        }}
        onSave={async () => {
          await new Promise((resolve) => setTimeout(resolve, 700));
          if (simulateError) throw new Error("Demonstration failure");
        }}
      />
      <p className="text-xs text-muted-foreground">
        Local demonstration only. No project data is stored or sent.
      </p>
    </div>
  );
}
export const blockEntries = [
  [
    "application-shell",
    "Application shell",
    "New-project shell with standard/full page width and a saved preference.",
  ],
  [
    "filtered-list",
    "List with filters",
    "Search, status filters, sortable names, pagination and empty results.",
  ],
  [
    "edit-form",
    "Edit form",
    "Associated validation, unsaved changes, saving, success and retry states.",
  ],
] as const;
