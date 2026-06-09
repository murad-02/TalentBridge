"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import { daysLabel, STALE_DAYS, type Application } from "./data";

/**
 * Board card (Module 8). Company logo (24px), role + company, a days-in-stage
 * chip, and the contact person's initials if known. Closed cards read faded; a
 * --warning dot appears top-right once a card has sat > 7 days in a stage.
 *
 * Presentation only — the draggable wrapper and click-to-open live in
 * board-view.tsx so this same markup can render inside the DragOverlay.
 */
export const ApplicationCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    app: Application;
    /** Rendered inside the drag overlay — drops the hover affordance. */
    overlay?: boolean;
  }
>(({ app, overlay, className, ...props }, ref) => {
  const stale = app.daysInStage > STALE_DAYS && app.stage !== "Closed";
  return (
    <div
      ref={ref}
      className={cn(
        "relative rounded-lg border border-border bg-surface p-3 text-left",
        app.stage === "Closed" && "opacity-60",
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

      <div className="flex items-start gap-2.5">
        <CompanyLogo name={app.company} size={24} />
        <div className="min-w-0 flex-1 pr-2">
          <p className="truncate text-sm font-semibold text-ink">{app.role}</p>
          <p className="truncate text-xs text-muted">{app.company}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface-2 px-2 py-0.5 text-xs font-medium text-muted">
          {daysLabel(app.daysInStage)}
        </span>
        {app.contact && (
          <Avatar size="sm" name={app.contact.name} className="size-6 text-xs" />
        )}
      </div>
    </div>
  );
});
ApplicationCard.displayName = "ApplicationCard";
