"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { sessionHistory } from "./data";

export function HistoryTab() {
  return (
    <div className="mx-auto max-w-reading">
      <Card className="overflow-hidden">
        <ul className="divide-y divide-border-subtle">
          {sessionHistory.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors duration-fast hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                data-testid={`coach-history-${s.id}`}
              >
                <Badge variant="default" className="shrink-0">
                  {s.type}
                </Badge>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-ink-2">{s.summary}</p>
                  <p className="text-xs text-muted">{s.date}</p>
                </div>
                <ChevronRight
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-muted-2"
                  aria-hidden
                />
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
