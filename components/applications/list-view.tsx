"use client";

import * as React from "react";
import { MoreHorizontal, Eye, StickyNote, Ban, Ghost } from "lucide-react";
import { DataTable, type Column } from "@/components/ui";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import { Popover, PopoverItem, PopoverSeparator } from "@/components/app-shell/popover";
import { StageChip } from "./stage-chip";
import {
  activityLabel,
  daysLabel,
  STAGES,
  type Application,
} from "./data";

/**
 * List view (Module 8) — the shared DataTable with sortable columns. The Stage
 * column reuses the Module 5 chip scheme; the Actions column opens a three-dot
 * menu (View details, Add note, Withdraw, Mark as ghosted).
 */
export function ListView({
  apps,
  onOpen,
  onAddNote,
  onWithdraw,
  onGhost,
}: {
  apps: Application[];
  onOpen: (app: Application) => void;
  onAddNote: (app: Application) => void;
  onWithdraw: (app: Application) => void;
  onGhost: (app: Application) => void;
}) {
  const columns: Column<Application>[] = [
    {
      key: "company",
      header: "Company",
      sortValue: (a) => a.company.toLowerCase(),
      cell: (a) => (
        <span className="flex items-center gap-2.5">
          <CompanyLogo name={a.company} size={28} />
          <span className="font-medium text-ink">{a.company}</span>
        </span>
      ),
    },
    {
      key: "role",
      header: "Role",
      sortValue: (a) => a.role.toLowerCase(),
      cell: (a) => <span className="text-ink-2">{a.role}</span>,
    },
    {
      key: "stage",
      header: "Stage",
      sortValue: (a) => STAGES.indexOf(a.stage),
      cell: (a) => <StageChip stage={a.stage} animateChange />,
    },
    {
      key: "activity",
      header: "Last Activity",
      sortValue: (a) => a.lastActivityDays,
      cell: (a) => (
        <span className="text-muted">{activityLabel(a.lastActivityDays)}</span>
      ),
    },
    {
      key: "days",
      header: "Days in Stage",
      sortValue: (a) => a.daysInStage,
      align: "right",
      cell: (a) => <span className="text-ink-2">{daysLabel(a.daysInStage)}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      cell: (a) => (
        <div
          className="flex justify-end"
          // Keep menu interactions from triggering the row's onRowClick.
          onClick={(e) => e.stopPropagation()}
        >
          <Popover
            align="end"
            trigger={({ ref, onClick, ...aria }) => (
              <button
                ref={ref}
                onClick={onClick}
                {...aria}
                aria-label={`Actions for ${a.role} at ${a.company}`}
                className="inline-flex size-8 items-center justify-center rounded-sm text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <MoreHorizontal className="size-4" strokeWidth={1.75} />
              </button>
            )}
          >
            <PopoverItem onClick={() => onOpen(a)}>
              <Eye strokeWidth={1.75} />
              View details
            </PopoverItem>
            <PopoverItem onClick={() => onAddNote(a)}>
              <StickyNote strokeWidth={1.75} />
              Add note
            </PopoverItem>
            <PopoverSeparator />
            <PopoverItem onClick={() => onWithdraw(a)}>
              <Ban strokeWidth={1.75} />
              Withdraw application
            </PopoverItem>
            <PopoverItem destructive onClick={() => onGhost(a)}>
              <Ghost strokeWidth={1.75} />
              Mark as ghosted
            </PopoverItem>
          </Popover>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={apps}
      rowKey={(a) => a.id}
      onRowClick={onOpen}
      caption="Your applications"
    />
  );
}
