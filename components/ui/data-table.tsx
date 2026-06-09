"use client";

import * as React from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * DataTable — Part 1 §1.10. Sortable columns, sticky header, zebra rows on
 * --surface-2. A small, dependency-free table; client-side sorting only.
 */
export interface Column<T> {
  key: string;
  header: string;
  /** Cell renderer. */
  cell: (row: T) => React.ReactNode;
  /** When set, enables sorting and provides the comparable value. */
  sortValue?: (row: T) => string | number;
  align?: "left" | "right" | "center";
  className?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  /** Stable row key accessor. */
  rowKey: (row: T) => string | number;
  onRowClick?: (row: T) => void;
  /** Sticky header offset — defaults to 0. */
  stickyHeader?: boolean;
  className?: string;
  caption?: string;
}

type SortDir = "asc" | "desc";

export function DataTable<T>({
  columns,
  data,
  rowKey,
  onRowClick,
  stickyHeader = true,
  className,
  caption,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<{ key: string; dir: SortDir } | null>(
    null,
  );

  const sorted = React.useMemo(() => {
    if (!sort) return data;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return data;
    const getVal = col.sortValue;
    return [...data].sort((a, b) => {
      const av = getVal(a);
      const bv = getVal(b);
      if (av < bv) return sort.dir === "asc" ? -1 : 1;
      if (av > bv) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sort, columns]);

  function toggleSort(key: string) {
    setSort((prev) => {
      if (prev?.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return null;
    });
  }

  const alignClass = (align?: Column<T>["align"]) =>
    align === "right"
      ? "text-right"
      : align === "center"
        ? "text-center"
        : "text-left";

  return (
    <div
      className={cn(
        "w-full overflow-auto rounded-lg border border-border",
        className,
      )}
    >
      <table className="w-full border-collapse text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead
          className={cn(
            "bg-surface text-left",
            stickyHeader && "sticky top-0 z-10",
          )}
        >
          <tr className="border-b border-border">
            {columns.map((col) => {
              const isSorted = sort?.key === col.key;
              const sortable = Boolean(col.sortValue);
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={
                    isSorted
                      ? sort!.dir === "asc"
                        ? "ascending"
                        : "descending"
                      : sortable
                        ? "none"
                        : undefined
                  }
                  className={cn(
                    "whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted",
                    alignClass(col.align),
                    col.className,
                  )}
                >
                  {sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-sm text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                        col.align === "right" && "flex-row-reverse",
                        isSorted && "text-ink",
                      )}
                    >
                      <span>{col.header}</span>
                      {isSorted ? (
                        sort!.dir === "asc" ? (
                          <ChevronUp className="size-3.5" strokeWidth={2} />
                        ) : (
                          <ChevronDown className="size-3.5" strokeWidth={2} />
                        )
                      ) : (
                        <ChevronsUpDown
                          className="size-3.5 opacity-50"
                          strokeWidth={2}
                        />
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr
              key={rowKey(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={cn(
                "border-b border-border-subtle text-ink-2 transition-colors last:border-0",
                i % 2 === 1 && "bg-surface-2",
                onRowClick &&
                  "cursor-pointer hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink",
              )}
              tabIndex={onRowClick ? 0 : undefined}
              onKeyDown={
                onRowClick
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onRowClick(row);
                      }
                    }
                  : undefined
              }
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    "px-4 py-3 align-middle",
                    alignClass(col.align),
                    col.className,
                  )}
                >
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
