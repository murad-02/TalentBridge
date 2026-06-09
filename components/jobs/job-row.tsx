"use client";

import * as React from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import { MatchRing } from "@/components/dashboard/match-ring";
import { CURRENCY_SYMBOL, type Job, type Currency } from "./data";

function postedLabel(days: number): string {
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 14) return "1 week ago";
  return `${Math.floor(days / 7)} weeks ago`;
}

/** A 4px middle-dot separator between metadata items. */
function Dot() {
  return (
    <span aria-hidden className="text-muted-2">
      ·
    </span>
  );
}

/**
 * A single job result row (Module 6). Rows form a list with shared 1px
 * dividers — no individual card containers, no lift or shadow on hover, just a
 * --surface-2 background change. Save sits in the top-right corner and fades in
 * on hover/focus.
 */
export function JobRow({
  job,
  currency,
  saved,
  onToggleSave,
}: {
  job: Job;
  currency: Currency;
  saved: boolean;
  onToggleSave: (id: string) => void;
}) {
  const sym = CURRENCY_SYMBOL[currency];
  return (
    <Link
      href={`/jobs/${job.id}`}
      className={cn(
        "group relative flex items-center gap-4 px-3 py-4 transition-colors duration-fast ease-ease",
        "hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset",
      )}
    >
      <CompanyLogo name={job.company} size={40} />

      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-semibold text-ink">
          {job.role}
        </p>
        <p className="truncate text-sm text-muted">{job.company}</p>

        {job.requiredMatched > 0 && (
          <span className="mt-1.5 inline-flex items-center rounded-full border border-border-subtle bg-surface-2 px-2 py-0.5 text-xs font-medium text-ink-2">
            {job.requiredMatched}/{job.requiredTotal} required skills match
          </span>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          <span>{job.remote ? "Remote" : job.location}</span>
          <Dot />
          <span>
            {sym}
            {job.salaryMin}k – {sym}
            {job.salaryMax}k
          </span>
          <Dot />
          <span>{job.workType}</span>
          <Dot />
          <span>{postedLabel(job.postedDaysAgo)}</span>
        </div>
      </div>

      {/* Right cluster: Save in the top-right corner, match ring below it.
          Save always occupies its slot so row height stays stable as it fades. */}
      <div className="flex shrink-0 flex-col items-end gap-2 self-stretch">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleSave(job.id);
          }}
          aria-pressed={saved}
          aria-label={saved ? "Remove from saved" : "Save job"}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-sm border border-border bg-surface text-muted transition-[opacity,color,border-color] [transition-duration:200ms] ease-ease",
            "hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
            saved
              ? "opacity-100 text-ink"
              : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100",
          )}
        >
          <Bookmark
            strokeWidth={1.75}
            className={cn("size-4", saved && "fill-current")}
            aria-hidden
          />
        </button>
        <MatchRing value={job.score} size={56} />
      </div>
    </Link>
  );
}
