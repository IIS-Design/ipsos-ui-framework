import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
type Project = {
  id: string;
  name: string;
  market: string;
  responses: number;
  status: string;
};
const rows: Project[] = Array.from({ length: 12 }, (_, index) => ({
  id: `project-${index + 1}`,
  name:
    ["Brand tracking", "Customer experience", "Market understanding"][
      index % 3
    ] + ` ${index + 1}`,
  market: ["United Kingdom", "France", "Germany"][index % 3],
  responses: (index + 1) * 125,
  status: index % 2 ? "Pending" : "Active",
}));
const columns: DataTableColumn<Project>[] = [
  {
    id: "name",
    header: "Project",
    getValue: (row) => row.name,
    hideable: false,
  },
  { id: "market", header: "Market", getValue: (row) => row.market },
  { id: "responses", header: "Responses", getValue: (row) => row.responses },
  {
    id: "status",
    header: "Status",
    getValue: (row) => row.status,
    cell: (row) => (
      <Badge variant={row.status === "Active" ? "default" : "outline"}>
        {row.status}
      </Badge>
    ),
  },
];
export default function DataTableExample() {
  return (
    <DataTable
      label="Research projects"
      rows={rows}
      columns={columns}
      getRowId={(row) => row.id}
    />
  );
}
