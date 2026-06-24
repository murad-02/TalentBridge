"use client";

import * as React from "react";
import { CalendarClock, ExternalLink, User, X } from "lucide-react";
import { Button, Switch } from "@/components/ui";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import type { Conversation } from "./data";

/**
 * Context panel (Module 15). For the job seeker, this summarises the job posting
 * behind the conversation, with quick actions and a per-thread mute toggle.
 */
export function ContextPanel({
  conversation,
  onClose,
}: {
  conversation: Conversation;
  onClose?: () => void;
}) {
  const [muted, setMuted] = React.useState(false);
  const { job } = conversation;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
        <p className="text-sm font-semibold text-ink">Details</p>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="inline-flex size-8 items-center justify-center rounded-sm text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink xl:hidden"
          >
            <X strokeWidth={1.75} className="size-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Job posting summary */}
        <div className="rounded-lg border border-border p-4">
          <div className="flex items-center gap-3">
            <CompanyLogo name={job.company} size={40} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                {job.title}
              </p>
              <p className="truncate text-xs text-muted">{job.company}</p>
            </div>
          </div>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Salary</dt>
              <dd className="text-right text-ink-2">{job.salary}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Location</dt>
              <dd className="text-right text-ink-2">{job.location}</dd>
            </div>
          </dl>
        </div>

        {/* Quick actions */}
        <div className="mt-4 space-y-2">
          <Button variant="secondary" size="sm" className="w-full justify-start">
            <CalendarClock strokeWidth={1.75} />
            Schedule interview
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start">
            <User strokeWidth={1.75} />
            View full profile
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start">
            <ExternalLink strokeWidth={1.75} />
            View job posting
          </Button>
        </div>
      </div>

      {/* Mute */}
      <div className="flex items-center justify-between gap-3 border-t border-border-subtle px-4 py-3">
        <label htmlFor="mute-thread" className="text-sm text-ink-2">
          Mute notifications for this thread
        </label>
        <Switch
          id="mute-thread"
          checked={muted}
          onCheckedChange={setMuted}
          aria-label="Mute notifications for this thread"
        />
      </div>
    </div>
  );
}
