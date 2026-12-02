"use client";
import { useMemo, useState, useId } from "react";
import { ArrowDownUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Pagination } from "@/components/ui/pagination";
import { Empty, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
export type ListRecord = {
  id: string;
  name: string;
  market: string;
  status: "Active" | "Pending" | "Draft";
};
export type FilteredListProps = {
  records: ListRecord[];
  title?: string;
  pageSize?: number;
};
/** Client-side pattern for small prototype datasets; fetching and authorization stay in the application. */
export function FilteredList({
  records,
  title = "Projects",
  pageSize = 5,
}: FilteredListProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [descending, setDescending] = useState(false);
  const size = Math.max(1, Math.floor(pageSize) || 5);
  const filtered = useMemo(
    () =>
      records
        .filter(
          (row) =>
            (status === "all" || row.status === status) &&
            `${row.name} ${row.market}`
              .toLowerCase()
              .includes(query.toLowerCase()),
        )
        .sort((a, b) => a.name.localeCompare(b.name) * (descending ? -1 : 1)),
    [records, query, status, descending],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * size, current * size);
  function clear() {
    setQuery("");
    setStatus("all");
    setPage(1);
  }
  return (
    <section aria-label={title} className="w-full space-y-5">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Search, filter and browse your records.
        </p>
      </div>
      <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_180px_auto]">
        <Field>
          <Label htmlFor={`${id}-search`}>Search records</Label>
          <Input
            id={`${id}-search`}
            type="search"
            value={query}
            placeholder="Search by name or market"
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        </Field>
        <Field>
          <Label htmlFor={`${id}-status`}>Status</Label>
          <Select
            value={status}
            onValueChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
          >
            <SelectTrigger id={`${id}-status`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["all", "Active", "Pending", "Draft"].map((value) => (
                <SelectItem key={value} value={value}>
                  {value === "all" ? "All statuses" : value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Button
          type="button"
          variant="outline"
          onClick={clear}
          disabled={!query && status === "all"}
        >
          Clear filters
        </Button>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "record" : "records"} found
      </p>
      {filtered.length ? (
        <>
          <Table>
            <TableCaption>
              Filtered records · example client-side listing
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead aria-sort={descending ? "descending" : "ascending"}>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 font-medium"
                    onClick={() => {
                      setDescending(!descending);
                      setPage(1);
                    }}
                  >
                    Name
                    <ArrowDownUp aria-hidden="true" className="size-3.5" />
                  </button>
                </TableHead>
                <TableHead>Market</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell>{row.market}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        row.status === "Active"
                          ? "default"
                          : row.status === "Pending"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination page={current} pageCount={pages} onPageChange={setPage} />
        </>
      ) : (
        <Empty>
          <EmptyTitle>No matching records</EmptyTitle>
          <EmptyDescription>
            Try another search or clear the filters.
          </EmptyDescription>
          <Button type="button" variant="outline" onClick={clear}>
            Clear filters
          </Button>
        </Empty>
      )}
    </section>
  );
}
