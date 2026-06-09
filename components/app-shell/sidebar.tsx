"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  User,
  EyeOff,
  LogOut,
} from "lucide-react";
import { Avatar, Switch, Tooltip } from "@/components/ui";
import { cn } from "@/lib/utils";
import { navItems } from "./nav";
import { Popover, PopoverItem, PopoverSeparator } from "./popover";
import { currentUser } from "@/components/dashboard/data";

/* ------------------------------------------------------------------ */
/* Nav list — shared by the desktop sidebar and the mobile drawer.     */
/* ------------------------------------------------------------------ */

function NavList({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-0.5 px-3" aria-label="Primary">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active =
          pathname === item.href || pathname.startsWith(item.href + "/");

        const link = (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative flex h-9 items-center rounded-sm text-sm font-medium transition-colors duration-fast ease-ease",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
              collapsed ? "justify-center px-0" : "gap-3 px-3",
              active
                ? "text-ink"
                : "text-muted hover:bg-surface-2 hover:text-ink-2",
            )}
          >
            {/* 2px left border in --ink for the active item (spec). */}
            {active && (
              <span
                aria-hidden
                className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-ink"
              />
            )}
            <Icon
              strokeWidth={1.75}
              className="size-4 shrink-0"
              aria-hidden
            />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </Link>
        );

        return collapsed ? (
          <Tooltip key={item.href} content={item.label} side="right">
            {link}
          </Tooltip>
        ) : (
          link
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* User control — avatar + name + chevron opening the account popover. */
/* ------------------------------------------------------------------ */

function UserControl({
  collapsed,
  stealth,
  onStealthChange,
  side = "top",
}: {
  collapsed: boolean;
  stealth: boolean;
  onStealthChange: (v: boolean) => void;
  side?: "top" | "bottom";
}) {
  return (
    <Popover
      side={side}
      align="start"
      className="w-[216px]"
      trigger={({ ref, onClick, ...aria }) => (
        <button
          ref={ref}
          onClick={onClick}
          {...aria}
          className={cn(
            "flex w-full items-center rounded-sm border border-transparent text-left transition-colors duration-fast ease-ease",
            "hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
            collapsed ? "justify-center p-1.5" : "gap-2.5 p-2",
          )}
        >
          <Avatar size="sm" name={currentUser.fullName} />
          {!collapsed && (
            <>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink">
                  {currentUser.fullName}
                </span>
                <span className="block truncate text-xs text-muted">
                  {stealth ? "Stealth mode on" : "Open to offers"}
                </span>
              </span>
              <ChevronDown
                strokeWidth={1.75}
                className="size-4 shrink-0 text-muted"
                aria-hidden
              />
            </>
          )}
        </button>
      )}
    >
      <PopoverItem asChild>
        <Link href="/profile">
          <User strokeWidth={1.75} />
          Profile
        </Link>
      </PopoverItem>

      {/* Stealth toggle stays open while flipping — stop the panel's
          close-on-click so the user sees the state change. */}
      <div
        role="menuitemcheckbox"
        aria-checked={stealth}
        onClick={(e) => e.stopPropagation()}
        className="flex items-center gap-2.5 rounded-sm px-2.5 py-2 text-sm font-medium text-ink-2"
      >
        <EyeOff strokeWidth={1.75} className="size-4 shrink-0 text-muted" aria-hidden />
        <label htmlFor="stealth-toggle" className="flex-1 cursor-pointer">
          Stealth mode
        </label>
        <Switch
          id="stealth-toggle"
          checked={stealth}
          onCheckedChange={onStealthChange}
          aria-label="Toggle stealth mode"
        />
      </div>

      <PopoverSeparator />

      <PopoverItem asChild>
        <Link href="/signin">
          <LogOut strokeWidth={1.75} />
          Sign out
        </Link>
      </PopoverItem>
    </Popover>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop sidebar.                                                    */
/* ------------------------------------------------------------------ */

export function Sidebar({
  collapsed,
  onToggleCollapse,
  stealth,
  onStealthChange,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
  stealth: boolean;
  onStealthChange: (v: boolean) => void;
}) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden shrink-0 flex-col border-r border-border bg-surface transition-[width] duration-200 ease-ease md:flex",
        collapsed ? "w-16" : "w-60",
      )}
    >
      {/* Logo + collapse toggle */}
      <div
        className={cn(
          "flex h-14 items-center border-b border-border-subtle",
          collapsed ? "justify-center px-2" : "justify-between px-4",
        )}
      >
        {!collapsed && (
          <Link
            href="/dashboard"
            className="rounded-sm text-base font-semibold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            TalentBridge
          </Link>
        )}
        <Tooltip
          content={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          side="right"
        >
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="inline-flex size-8 items-center justify-center rounded-sm text-muted transition-colors duration-fast hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {collapsed ? (
              <ChevronsRight strokeWidth={1.75} className="size-4" aria-hidden />
            ) : (
              <ChevronsLeft strokeWidth={1.75} className="size-4" aria-hidden />
            )}
          </button>
        </Tooltip>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-4">
        <NavList collapsed={collapsed} />
      </div>

      {/* User */}
      <div className="border-t border-border-subtle p-2">
        <UserControl
          collapsed={collapsed}
          stealth={stealth}
          onStealthChange={onStealthChange}
          side="top"
        />
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile drawer body — full-width nav, reused inside the Drawer.      */
/* ------------------------------------------------------------------ */

export function MobileSidebarBody({
  stealth,
  onStealthChange,
  onNavigate,
}: {
  stealth: boolean;
  onStealthChange: (v: boolean) => void;
  onNavigate: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center px-5">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="rounded-sm text-base font-semibold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          TalentBridge
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto border-t border-border-subtle py-4">
        <NavList collapsed={false} onNavigate={onNavigate} />
      </div>
      <div className="border-t border-border-subtle p-2">
        <UserControl
          collapsed={false}
          stealth={stealth}
          onStealthChange={onStealthChange}
          side="top"
        />
      </div>
    </div>
  );
}
