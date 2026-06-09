"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Search, Bell, User, Settings, LogOut } from "lucide-react";
import { Avatar } from "@/components/ui";
import { cn } from "@/lib/utils";
import { Popover, PopoverItem, PopoverSeparator } from "./popover";
import { currentUser } from "@/components/dashboard/data";

const notifications = [
  {
    id: "n1",
    text: "Northwind moved your application to Interview scheduled.",
    time: "2h ago",
  },
  { id: "n2", text: "12 new jobs match your profile today.", time: "5h ago" },
  {
    id: "n3",
    text: "Cartograph viewed your profile.",
    time: "Yesterday",
  },
];

export function Topbar({
  title,
  onOpenMobileNav,
}: {
  title: string;
  onOpenMobileNav: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-paper/95 px-4 backdrop-blur-[8px] md:px-6">
      {/* Mobile hamburger */}
      <button
        type="button"
        onClick={onOpenMobileNav}
        aria-label="Open navigation"
        className="inline-flex size-9 items-center justify-center rounded-sm text-ink-2 transition-colors duration-fast hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper md:hidden"
      >
        <Menu strokeWidth={1.75} className="size-5" aria-hidden />
      </button>

      {/* Page title */}
      <h1 className="shrink-0 text-base font-semibold text-ink">{title}</h1>

      {/* Global search — center, grows to fill */}
      <div className="mx-auto hidden w-full max-w-md md:block">
        <label htmlFor="global-search" className="sr-only">
          Search jobs, companies, skills
        </label>
        <div className="relative">
          <Search
            strokeWidth={1.75}
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-2"
            aria-hidden
          />
          <input
            id="global-search"
            type="search"
            placeholder="Search jobs, companies, skills"
            className="h-9 w-full rounded-sm border border-border bg-surface pl-9 pr-3 text-sm text-ink-2 placeholder:text-muted-2 transition-colors duration-fast focus:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          />
        </div>
      </div>

      {/* Right cluster */}
      <div className="ml-auto flex items-center gap-1 md:ml-0">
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
              className="relative inline-flex size-9 items-center justify-center rounded-sm text-ink-2 transition-colors duration-fast hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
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
              <Link href="/notifications" className="justify-center text-muted">
                View all
              </Link>
            </PopoverItem>
          </div>
        </Popover>

        {/* Account */}
        <Popover
          side="bottom"
          align="end"
          className="w-[216px]"
          trigger={({ ref, onClick, ...aria }) => (
            <button
              ref={ref}
              onClick={onClick}
              {...aria}
              aria-label="Account menu"
              className={cn(
                "inline-flex items-center justify-center rounded-full p-0.5 transition-shadow duration-fast",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
              )}
            >
              <Avatar size="sm" name={currentUser.fullName} />
            </button>
          )}
        >
          <div className="border-b border-border-subtle px-2.5 py-2">
            <p className="truncate text-sm font-medium text-ink">
              {currentUser.fullName}
            </p>
            <p className="truncate text-xs text-muted">{currentUser.email}</p>
          </div>
          <div className="py-1">
            <PopoverItem asChild>
              <Link href="/profile">
                <User strokeWidth={1.75} />
                Profile
              </Link>
            </PopoverItem>
            <PopoverItem asChild>
              <Link href="/settings">
                <Settings strokeWidth={1.75} />
                Settings
              </Link>
            </PopoverItem>
          </div>
          <PopoverSeparator />
          <div className="py-1">
            <PopoverItem asChild>
              <Link href="/signin">
                <LogOut strokeWidth={1.75} />
                Sign out
              </Link>
            </PopoverItem>
          </div>
        </Popover>
      </div>
    </header>
  );
}
