"use client";

import * as React from "react";
import { X } from "lucide-react";
import { type Filters, type FilterToken } from "./filtering";

/**
 * Active filters row (Module 6). Each token is a removable chip. New chips
 * mount with an 180ms fade + 4px slide-down — because the list is keyed by
 * token, only newly added chips run the entrance animation.
 */
export function ActiveFilters({
  tokens,
  filters,
  onChange,
  onClearAll,
}: {
  tokens: FilterToken[];
  filters: Filters;
  onChange: (next: Filters) => void;
  onClearAll: () => void;
}) {
  if (tokens.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {tokens.map((token) => (
        <span
          key={token.key}
          className="inline-flex animate-fade-up items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium text-ink-2 [animation-duration:180ms]"
        >
          {token.label}
          <button
            type="button"
            onClick={() => onChange(token.remove(filters))}
            aria-label={`Remove ${token.label} filter`}
            className="-mr-1 ml-0.5 inline-flex size-4 items-center justify-center rounded-full text-muted opacity-70 transition-opacity hover:opacity-100 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-paper"
          >
            <X className="size-3" strokeWidth={2} aria-hidden />
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="rounded-sm px-1 text-xs font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        Clear all
      </button>
    </div>
  );
}
