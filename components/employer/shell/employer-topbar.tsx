"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Bell, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverItem,
} from "@/components/app-shell/popover";
import { KarmaRing } from "../karma-ring";
import { company, karma } from "../data";

const notifications = [
  { id: "n1", text: "Maya Chen applied to Senior Product Designer.", time: "12 min ago" },
  { id: "n2", text: "Daniel Rivas moved to Interview.", time: "1 hr ago" },
  { id: "n3", text: "Priya Nair replied about the PM role.", time: "3 hrs ago" },
];

/**
 * Employer top bar (Module 12). Page title on the left; the right cluster shows
 * the company name plus a clickable Karma badge that opens a breakdown panel,
 * and a notifications menu. Accountability stays visible at all times.
 */
export function EmployerTopbar({
  title,
  onOpenMobileNav,
}: {
  title: string;
  onOpenMobileNav: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-paper/95 px-4 backdrop-blur-[8px] md:px-6">
      <button
        type="button"
        onClick={onOpenMobileNav}
        aria-label="Open navigation"
        className="inline-flex size-9 items-center justify-center rounded-sm text-ink-2 transition-colors duration-fast hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper md:hidden"
      >
        <Menu strokeWidth={1.75} className="size-5" aria-hidden />
      </button>

      <h1 className="shrink-0 text-base font-semibold text-ink">{title}</h1>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden text-sm text-muted sm:block">
          {company.name}
        </span>

        {/* Karma badge → breakdown panel */}
        <Popover
          side="bottom"
          align="end"
          className="w-72 p-0"
          trigger={({ ref, onClick, ...aria }) => (
            <button
              ref={ref}
              onClick={onClick}
              {...aria}
              aria-label={`Karma score ${karma.overall}. Open breakdown.`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-sm font-medium text-ink transition-colors duration-fast hover:border-border-strong hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <ShieldCheck
                strokeWidth={1.75}
                className="size-4 text-success"
                aria-hidden
              />
              Karma {karma.overall}
            </button>
          )}
        >
          <div className="flex items-center gap-4 border-b border-border-subtle p-4">
            <KarmaRing value={karma.overall} size={64} stroke={6} />
            <div>
              <p className="text-sm font-semibold text-ink">Employer Karma</p>
              <p className="text-xs text-muted">
                How candidates experience your hiring process.
              </p>
            </div>
          </div>
          <ul className="space-y-2.5 p-4">
            {karma.factors.map((f) => (
              <li key={f.label}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-ink-2">{f.label}</span>
                  <span className="tabular-nums text-muted">{f.value}</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full bg-ink"
                    style={{ width: `${f.value}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Popover>

        {/* Notifications */}
        <Popover
          side="bottom"
          align="end"
          className="w-80 p-0"
          trigger={({ ref, onClick, ...aria }) => (
            <button
              ref={ref}
              onClick={onClick}
              {...aria}
              aria-label="Notifications"
              className={cn(
                "relative inline-flex size-9 items-center justify-center rounded-sm text-ink-2 transition-colors duration-fast hover:bg-surface-2",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
              )}
            >
              <Bell strokeWidth={1.75} className="size-5" aria-hidden />
              <span
                aria-hidden
                className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent ring-2 ring-paper"
              />
            </button>
          )}
        >
          <div className="border-b border-border-subtle px-4 py-3">
            <p className="text-sm font-semibold text-ink">Notifications</p>
          </div>
          <ul className="max-h-80 overflow-y-auto py-1">
            {notifications.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  role="menuitem"
                  className="flex w-full flex-col gap-0.5 px-4 py-2.5 text-left transition-colors duration-fast hover:bg-surface-2 focus-visible:outline-none focus-visible:bg-surface-2"
                >
                  <span className="text-sm text-ink-2">{n.text}</span>
                  <span className="text-xs text-muted">{n.time}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-border-subtle p-1">
            <PopoverItem asChild>
              <Link href="/employer/messages" className="justify-center text-muted">
                View all
              </Link>
            </PopoverItem>
          </div>
        </Popover>
      </div>
    </header>
  );
}
