import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import { activeApplications, type ApplicationStage } from "./data";

/**
 * Stage chip — neutral for Applied; warning / accent / success tints for the
 * later stages (Module 5 spec). Status colors live only inside small chips
 * (Part 1 §1.3).
 */
function StageChip({ stage }: { stage: ApplicationStage }) {
  const styles: Record<ApplicationStage, string> = {
    Applied: "border-border bg-surface-2 text-ink-2",
    Reviewing: "border-transparent bg-warning-soft text-warning",
    "Interview scheduled": "border-transparent bg-accent-soft text-accent-ink",
    Offer: "border-transparent bg-success-soft text-success",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        styles[stage],
      )}
    >
      {stage}
    </span>
  );
}

export function ActiveApplications() {
  return (
    <Card>
      <Card.Header className="flex-row items-center justify-between">
        <Card.Title>Active applications</Card.Title>
        <Link
          href="/applications"
          className="rounded-sm text-sm font-medium text-muted transition-colors duration-fast hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          View all
        </Link>
      </Card.Header>
      <div className="p-2">
        <ul>
          {activeApplications.map((app) => (
            <li key={app.id}>
              <Link
                href={`/applications/${app.id}`}
                className="flex items-center gap-3 rounded-sm px-2.5 py-2.5 transition-colors duration-fast hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset"
              >
                <CompanyLogo name={app.company} size={32} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">
                    {app.role}
                  </p>
                  <p className="truncate text-sm text-muted">{app.company}</p>
                </div>
                <StageChip stage={app.stage} />
                <ChevronRight
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-muted-2"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
