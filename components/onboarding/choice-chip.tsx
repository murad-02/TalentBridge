"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Module 4 chip-style toggle. NOT a rounded pill (the spec is explicit) — it's
 * rounded-md with a 1px border, 8/14 padding. Hover deepens the border; the
 * selected state fills with --ink background and --paper text.
 */
export function ChoiceChip({
  selected,
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      className={cn(
        "rounded-md border px-3.5 py-2 text-sm font-medium transition-colors duration-fast ease-ease",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        selected
          ? "border-ink bg-ink text-paper"
          : "border-border bg-surface text-ink-2 hover:border-border-strong",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
