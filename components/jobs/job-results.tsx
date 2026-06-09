"use client";

import * as React from "react";
import { SearchX } from "lucide-react";
import {
  Button,
  EmptyState,
  Skeleton,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui";
import { JobRow } from "./job-row";
import { SORT_OPTIONS, type SortKey } from "./filtering";
import { type Job, type Currency } from "./data";

function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 px-3 py-4">
      <Skeleton className="size-10 rounded-sm" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-3 w-64" />
      </div>
      <Skeleton className="size-14 rounded-full" />
    </div>
  );
}

export function JobResults({
  jobs,
  total,
  loading,
  currency,
  sort,
  onSortChange,
  saved,
  onToggleSave,
  hasMore,
  loadingMore,
  onLoadMore,
  onResetFilters,
  activeFiltersSlot,
}: {
  jobs: Job[];
  total: number;
  loading: boolean;
  currency: Currency;
  sort: SortKey;
  onSortChange: (s: SortKey) => void;
  saved: Set<string>;
  onToggleSave: (id: string) => void;
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
  onResetFilters: () => void;
  activeFiltersSlot: React.ReactNode;
}) {
  return (
    <div>
      {/* Sort row */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          {loading
            ? "Searching…"
            : `${total} ${total === 1 ? "job" : "jobs"}`}
        </p>
        <div className="flex items-center gap-2">
          <span className="hidden text-sm text-muted sm:inline">Sort by</span>
          <Select value={sort} onValueChange={(v) => onSortChange(v as SortKey)}>
            <SelectTrigger className="h-9 w-[160px] text-sm" aria-label="Sort by">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active filters */}
      <div className="mt-3">{activeFiltersSlot}</div>

      {/* Results */}
      <div className="mt-4">
        {loading ? (
          <div className="divide-y divide-border rounded-lg border border-border bg-surface">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No matches with these filters."
            description="Try removing a filter or broadening your salary range."
            action={<Button onClick={onResetFilters}>Reset filters</Button>}
          />
        ) : (
          <>
            <div className="divide-y divide-border rounded-lg border border-border bg-surface">
              {jobs.map((job) => (
                <JobRow
                  key={job.id}
                  job={job}
                  currency={currency}
                  saved={saved.has(job.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-6 flex justify-center">
                <Button
                  variant="secondary"
                  onClick={onLoadMore}
                  loading={loadingMore}
                >
                  Load more
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
