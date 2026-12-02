"use client";
import { useState, type ReactNode } from "react";
import { ArrowUpDown } from "lucide-react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { compareTableValues, togglePageSelection } from "@/lib/data-table-utils";

export type DataTableColumn<T> = {
  id: string;
  header: string;
  getValue: (row: T) => string | number;
  cell?: (row: T) => ReactNode;
  sortable?: boolean;
  hideable?: boolean;
};
export function DataTable<T>({
  rows,
  columns,
  getRowId,
  label,
  initialPageSize = 5,
  selectedIds,
  onSelectionChange,
  selectable = true,
}: {
  rows: T[];
  columns: DataTableColumn<T>[];
  getRowId: (row: T) => string;
  label: string;
  initialPageSize?: number;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  selectable?: boolean;
}) {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(
    [5, 10, 25, 50].includes(initialPageSize) ? initialPageSize : 5,
  );
  const [hidden, setHidden] = useState<string[]>([]);
  const [sort, setSort] = useState<{ id: string; descending: boolean } | null>(
    null,
  );
  const [internalSelection, setInternalSelection] = useState<string[]>([]);
  const rowIds = rows.map(getRowId);
  const selected = [...new Set(selectedIds ?? internalSelection)].filter((id) =>
    rowIds.includes(id),
  );
  function select(ids: string[]) {
    if (selectedIds === undefined) setInternalSelection(ids);
    onSelectionChange?.(ids);
  }
  const activeColumn = columns.find((column) => column.id === sort?.id);
  const ordered = activeColumn
    ? [...rows].sort(
        (a, b) =>
          compareTableValues(
            activeColumn.getValue(a),
            activeColumn.getValue(b),
          ) * (sort?.descending ? -1 : 1),
      )
    : rows;
  const count = Math.max(1, Math.ceil(rows.length / size)),
    current = Math.min(page, count);
  const pageRows = ordered.slice((current - 1) * size, current * size),
    pageIds = pageRows.map(getRowId);
  const visible = columns.filter((column) => !hidden.includes(column.id));
  const allPage =
    pageIds.length > 0 && pageIds.every((id) => selected.includes(id));
  const somePage = pageIds.some((id) => selected.includes(id));
  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-muted-foreground">
          {rows.length} records
          {selectable ? ` · ${selected.length} selected` : ""}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {selectable && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={!selected.length}
              onClick={() => select([])}
            >
              Clear selection
            </Button>
          )}
          <Select
            value={String(size)}
            onValueChange={(value) => {
              setSize(Number(value));
              setPage(1);
            }}
          >
            <SelectTrigger
              aria-label={`${label} rows per page`}
              className="w-36"
              size="sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 25, 50].map((value) => (
                <SelectItem key={value} value={String(value)}>
                  {value} per page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline" size="sm">
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {columns.map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={!hidden.includes(column.id)}
                  disabled={
                    column.hideable === false ||
                    (!hidden.includes(column.id) && visible.length <= 1)
                  }
                  onSelect={(event) => event.preventDefault()}
                  onCheckedChange={(checked) => {
                    setHidden((current) =>
                      checked
                        ? current.filter((id) => id !== column.id)
                        : [...current, column.id],
                    );
                    if (!checked && sort?.id === column.id) setSort(null);
                  }}
                >
                  {column.header}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <Table>
        <TableCaption>{label}</TableCaption>
        <TableHeader>
          <TableRow>
            {selectable && (
              <TableHead className="w-12">
                <Checkbox
                  aria-label={`Select current page of ${label}`}
                  checked={allPage ? true : somePage ? "indeterminate" : false}
                  disabled={
                    !pageIds.length ||
                    (selectedIds !== undefined && !onSelectionChange)
                  }
                  onCheckedChange={() =>
                    select(togglePageSelection(selected, pageIds))
                  }
                />
              </TableHead>
            )}
            {visible.map((column) => (
              <TableHead
                key={column.id}
                aria-sort={
                  sort?.id === column.id
                    ? sort.descending
                      ? "descending"
                      : "ascending"
                    : undefined
                }
              >
                {column.sortable === false ? (
                  column.header
                ) : (
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-sm py-2 text-left outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                    onClick={() => {
                      setSort((current) =>
                        current?.id === column.id
                          ? { id: column.id, descending: !current.descending }
                          : { id: column.id, descending: false },
                      );
                      setPage(1);
                    }}
                  >
                    {column.header}
                    <ArrowUpDown
                      className="size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageRows.length ? (
            pageRows.map((row) => {
              const id = getRowId(row);
              return (
                <TableRow
                  key={id}
                  data-state={selected.includes(id) ? "selected" : undefined}
                >
                  {selectable && (
                    <TableCell>
                      <Checkbox
                        aria-label={`Select row ${id}`}
                        checked={selected.includes(id)}
                        disabled={
                          selectedIds !== undefined && !onSelectionChange
                        }
                        onCheckedChange={(checked) =>
                          select(
                            checked
                              ? [...selected, id]
                              : selected.filter((value) => value !== id),
                          )
                        }
                      />
                    </TableCell>
                  )}
                  {visible.map((column) => (
                    <TableCell key={column.id}>
                      {column.cell ? column.cell(row) : column.getValue(row)}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell
                colSpan={Math.max(1, visible.length + (selectable ? 1 : 0))}
                className="h-24 text-center text-muted-foreground"
              >
                No records found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <Pagination
        label={`${label} pagination`}
        page={current}
        pageCount={count}
        onPageChange={setPage}
      />
    </div>
  );
}
