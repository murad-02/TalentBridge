"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Module 3 editorial sidebar. A single quote, manually rotated via Previous /
 * Next — no auto-rotation, no image, no shadow. Flat --surface-2. (Spec: it's
 * a quote, period — no marketing illustration.)
 */
const quotes = [
  {
    quote:
      "The job search is the one professional skill no one is taught. The tools should do the teaching, not just the filtering.",
    name: "Priya Nadkarni",
    title: "Former Head of Talent, Atlas Software",
  },
  {
    quote:
      "Candidates don't quit because of rejection. They quit because of silence. Transparency is the whole game.",
    name: "Marcus Bell",
    title: "Career Coach & Author, The Honest Offer",
  },
  {
    quote:
      "A good match respects both sides' time. The best hiring I've seen felt less like a funnel and more like an introduction.",
    name: "Elena Vasquez",
    title: "VP People Operations, Northwind Labs",
  },
];

export function QuoteSidebar() {
  const [index, setIndex] = React.useState(0);
  const active = quotes[index];

  const go = (dir: -1 | 1) =>
    setIndex((i) => (i + dir + quotes.length) % quotes.length);

  return (
    <aside className="hidden flex-col justify-between bg-surface-2 px-12 py-12 lg:flex">
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-sm font-medium text-muted">{active.name}</p>
        <p className="text-sm text-muted-2">{active.title}</p>
        <blockquote className="mt-6 max-w-md text-2xl font-semibold leading-snug tracking-tight text-ink">
          “{active.quote}”
        </blockquote>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2" aria-hidden>
          {quotes.map((_, i) => (
            <span
              key={i}
              className={cn(
                "size-1.5 rounded-full transition-colors duration-fast",
                i === index ? "bg-ink" : "bg-border-strong",
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous quote"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border-strong bg-surface text-ink transition-colors duration-fast hover:border-ink hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2"
          >
            <ChevronLeft className="size-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next quote"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border-strong bg-surface text-ink transition-colors duration-fast hover:border-ink hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2"
          >
            <ChevronRight className="size-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </aside>
  );
}
