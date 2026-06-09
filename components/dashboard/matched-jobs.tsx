"use client";

import * as React from "react";
import Link from "next/link";
import { MapPin, Bookmark } from "lucide-react";
import { Card, Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui";
import { cn } from "@/lib/utils";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import { MatchRing } from "./match-ring";
import { jobMatches, type JobMatch, type JobTab } from "./data";

function MetaChip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

function SkillChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface-2 px-2.5 py-0.5 text-xs font-medium text-ink-2">
      {label}
    </span>
  );
}

function JobCard({
  job,
  saved,
  onToggleSave,
}: {
  job: JobMatch;
  saved: boolean;
  onToggleSave: (id: string) => void;
}) {
  return (
    <Link
      href={`/jobs/${job.id}`}
      className={cn(
        "group relative block rounded-lg border border-border bg-surface p-4 transition-[border-color,box-shadow] duration-fast ease-ease",
        "hover:border-border-strong hover:shadow-card",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
      )}
    >
      {/* Save — fades in on hover/focus per spec (200ms). */}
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
          "absolute right-3 top-3 z-10 inline-flex size-8 items-center justify-center rounded-sm border border-border bg-surface text-muted transition-[opacity,color,border-color] [transition-duration:200ms] ease-ease",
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

      <div className="flex gap-3">
        <CompanyLogo name={job.company} size={40} />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {/* Right padding leaves room for the save button corner. */}
              <p className="truncate pr-8 text-base font-semibold text-ink">
                {job.role}
              </p>
              <p className="truncate text-sm text-muted">{job.company}</p>
            </div>
            <MatchRing value={job.score} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-ink-2">{job.salary}</span>
            <MetaChip>
              <MapPin strokeWidth={1.75} className="size-3" aria-hidden />
              {job.remote ? "Remote" : job.location}
            </MetaChip>
            <MetaChip>{job.workType}</MetaChip>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.skills.slice(0, 3).map((skill) => (
              <SkillChip key={skill} label={skill} />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

const TABS: { value: JobTab; label: string }[] = [
  { value: "best", label: "Best matches" },
  { value: "new", label: "New today" },
  { value: "saved", label: "Saved" },
];

export function MatchedJobs() {
  const [saved, setSaved] = React.useState<Set<string>>(new Set());

  const toggleSave = React.useCallback((id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <Card>
      <Card.Header>
        <Card.Title>Matches for you</Card.Title>
      </Card.Header>
      <Card.Body>
        <Tabs defaultValue="best">
          <TabsList>
            {TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {TABS.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <div className="flex flex-col gap-3">
                {jobMatches[tab.value].map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    saved={saved.has(job.id)}
                    onToggleSave={toggleSave}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Card.Body>
    </Card>
  );
}
