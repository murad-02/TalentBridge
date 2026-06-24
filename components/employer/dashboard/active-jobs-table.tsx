"use client";

import * as React from "react";
import Link from "next/link";
import { MoreHorizontal, Users, Pencil, XCircle } from "lucide-react";
import { Card, DataTable, type Column } from "@/components/ui";
import { Popover, PopoverItem } from "@/components/app-shell/popover";
import { cn } from "@/lib/utils";
import { activeJobs, type JobRow } from "../data";

/** Per-job response score, colored by band (high / mid / low). */
function ResponseScore({ value }: { value: number }) {
  const tone =
    value >= 80 ? "text-success" : value >= 65 ? "text-ink" : "text-warning";
  return (
    <span className={cn("font-semibold tabular-nums", tone)}>{value}</span>
  );
}

function RowActions() {
  return (
    <Popover
      side="bottom"
      align="end"
      className="w-44"
      trigger={({ ref, onClick, ...aria }) => (
        <button
          ref={ref}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          {...aria}
          aria-label="Job actions"
          className="inline-flex size-8 items-center justify-center rounded-sm text-muted transition-colors duration-fast hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <MoreHorizontal strokeWidth={1.75} className="size-4" aria-hidden />
        </button>
      )}
    >
      <PopoverItem asChild>
        <Link href="/employer/candidates">
          <Users strokeWidth={1.75} />
          View candidates
        </Link>
      </PopoverItem>
      <PopoverItem asChild>
        <Link href="/employer/jobs">
          <Pencil strokeWidth={1.75} />
          Edit job
        </Link>
      </PopoverItem>
      <PopoverItem destructive>
        <XCircle strokeWidth={1.75} />
        Close job
      </PopoverItem>
    </Popover>
  );
}

/**
 * Active jobs table (Module 12). Uses the shared sortable DataTable. The
 * "Response score" column is the per-job Karma — how quickly this role's hiring
 * team has responded.
 */
export function ActiveJobsTable() {
  const columns: Column<JobRow>[] = [
    {
      key: "title",
      header: "Job title",
      cell: (r) => <span className="font-medium text-ink">{r.title}</span>,
      sortValue: (r) => r.title,
    },
    {
      key: "posted",
      header: "Posted",
      cell: (r) => <span className="text-muted">{r.posted}</span>,
      sortValue: (r) => r.postedSort,
    },
    {
      key: "applicants",
      header: "Applicants",
      cell: (r) => r.applicants,
      sortValue: (r) => r.applicants,
      align: "right",
    },
    {
      key: "inReview",
      header: "In review",
      cell: (r) => r.inReview,
      sortValue: (r) => r.inReview,
      align: "right",
    },
    {
      key: "responseScore",
      header: "Response score",
      cell: (r) => <ResponseScore value={r.responseScore} />,
      sortValue: (r) => r.responseScore,
      align: "right",
    },
    {
      key: "actions",
      header: "",
      cell: () => <RowActions />,
      align: "right",
    },
  ];

  return (
    <Card className="overflow-hidden">
      <Card.Header>
        <Card.Title className="text-base">Active jobs</Card.Title>
      </Card.Header>
      <DataTable
        columns={columns}
        data={activeJobs}
        rowKey={(r) => r.id}
        className="rounded-none border-0 border-t border-border-subtle"
      />
    </Card>
  );
}
