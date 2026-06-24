"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Avatar } from "@/components/ui";
import { MatchRing } from "@/components/dashboard/match-ring";
import { cn } from "@/lib/utils";
import { daysLabel, type PipelineCandidate } from "./data";

const STALE_DAYS = 7;

/**
 * Pipeline candidate card (Module 14). Avatar, name, current role/company (or
 * "Confidential" for stealth-mode candidates), match score, and a days-in-stage
 * chip. A --warning dot appears once a card sits in a stage over 7 days.
 *
 * Presentation only — the draggable wrapper, click-to-open, and shift-click
 * selection live in pipeline-board.tsx so this markup can render in the overlay.
 */
export const PipelineCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    candidate: PipelineCandidate;
    selected?: boolean;
    overlay?: boolean;
  }
>(({ candidate, selected, overlay, className, ...props }, ref) => {
  const stale = candidate.daysInStage > STALE_DAYS && candidate.stage !== "Closed";
  const company = candidate.confidential
    ? "Confidential"
    : candidate.currentCompany;

  return (
    <div
      ref={ref}
      className={cn(
        "relative rounded-lg border bg-surface p-3 text-left",
        candidate.stage === "Closed" && "opacity-60",
        selected ? "border-ink ring-2 ring-ink/20" : "border-border",
        !overlay &&
          "cursor-pointer transition-[border-color,box-shadow] duration-fast ease-ease hover:border-border-strong hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
        overlay && "shadow-card",
        className,
      )}
      {...props}
    >
      {stale && (
        <span
          className="absolute right-2 top-2 size-2 rounded-full bg-warning"
          aria-label="No movement in over a week"
        />
      )}
      {selected && (
        <span className="absolute right-2 top-2 flex size-4 items-center justify-center rounded-full bg-ink text-paper">
          <Check strokeWidth={3} className="size-2.5" />
        </span>
      )}

      <div className="flex items-start gap-2.5">
        <Avatar size="sm" name={candidate.name} className="size-7 text-xs" />
        <div className="min-w-0 flex-1 pr-3">
          <p className="truncate text-sm font-semibold text-ink">
            {candidate.name}
          </p>
          <p className="truncate text-xs text-muted">
            {candidate.currentRole} · {company}
          </p>
        </div>
        <MatchRing value={candidate.matchScore} size={32} stroke={3} />
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface-2 px-2 py-0.5 text-xs font-medium text-muted">
          {daysLabel(candidate.daysInStage)}
        </span>
        {candidate.sourced && (
          <span className="inline-flex items-center rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent-ink">
            Sourced
          </span>
        )}
      </div>
    </div>
  );
});
PipelineCard.displayName = "PipelineCard";
