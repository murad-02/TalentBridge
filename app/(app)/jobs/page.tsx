"use client";

import * as React from "react";
import { SlidersHorizontal } from "lucide-react";
import {
  PageHeader,
  Button,
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerTitle,
} from "@/components/ui";
import { FilterPanel } from "@/components/jobs/filter-panel";
import { JobResults } from "@/components/jobs/job-results";
import { ActiveFilters } from "@/components/jobs/active-filters";
import {
  defaultFilters,
  filterJobs,
  sortJobs,
  activeFilterTokens,
  type Filters,
  type SortKey,
} from "@/components/jobs/filtering";
import { type Job } from "@/components/jobs/data";

const PAGE_SIZE = 6;
const DEBOUNCE_MS = 250;

export default function JobsPage() {
  const [filters, setFilters] = React.useState<Filters>(defaultFilters);
  const [sort, setSort] = React.useState<SortKey>("best");
  const [saved, setSaved] = React.useState<Set<string>>(new Set());

  // Debounced result set — recomputed 250ms after the last filter change.
  const [filtered, setFiltered] = React.useState<Job[]>(() =>
    filterJobs(defaultFilters),
  );
  const [loading, setLoading] = React.useState(false);
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = React.useState(false);

  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Filter changes are debounced and show the skeleton list while pending.
  React.useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => {
      setFiltered(filterJobs(filters));
      setVisibleCount(PAGE_SIZE);
      setLoading(false);
    }, DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [filters]);

  // Sorting is instant — no skeleton.
  const sorted = React.useMemo(
    () => sortJobs(filtered, sort),
    [filtered, sort],
  );
  const visible = sorted.slice(0, visibleCount);
  const hasMore = visibleCount < sorted.length;

  const tokens = activeFilterTokens(filters);

  const patch = React.useCallback(
    (p: Partial<Filters>) => setFilters((prev) => ({ ...prev, ...p })),
    [],
  );
  const reset = React.useCallback(() => setFilters(defaultFilters), []);

  const toggleSave = React.useCallback((id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const loadMore = React.useCallback(() => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((c) => c + PAGE_SIZE);
      setLoadingMore(false);
    }, 600);
  }, []);

  return (
    <div>
      <PageHeader
        title="Jobs"
        description="Showing matches based on your profile. Edit preferences in Settings."
      />

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filter panel — sticky, scrolls independently (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-[72px] max-h-[calc(100vh-88px)] overflow-y-auto pb-6 pr-1">
            <FilterPanel filters={filters} onChange={patch} onReset={reset} />
          </div>
        </aside>

        {/* Results */}
        <div>
          {/* Mobile filters trigger */}
          <div className="mb-4 lg:hidden">
            <Button
              variant="secondary"
              onClick={() => setMobileOpen(true)}
              className="w-full sm:w-auto"
            >
              <SlidersHorizontal strokeWidth={1.75} />
              Filters
              {tokens.length > 0 && (
                <span className="ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-xs font-medium text-paper">
                  {tokens.length}
                </span>
              )}
            </Button>
          </div>

          <JobResults
            jobs={visible}
            total={sorted.length}
            loading={loading}
            currency={filters.currency}
            sort={sort}
            onSortChange={setSort}
            saved={saved}
            onToggleSave={toggleSave}
            hasMore={hasMore}
            loadingMore={loadingMore}
            onLoadMore={loadMore}
            onResetFilters={reset}
            activeFiltersSlot={
              <ActiveFilters
                tokens={tokens}
                filters={filters}
                onChange={setFilters}
                onClearAll={reset}
              />
            }
          />
        </div>
      </div>

      {/* Mobile filter drawer (slide-up) */}
      <Drawer open={mobileOpen} onOpenChange={setMobileOpen}>
        <DrawerContent side="bottom">
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <FilterPanel filters={filters} onChange={patch} onReset={reset} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
