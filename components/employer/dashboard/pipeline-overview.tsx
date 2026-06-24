"use client";

import * as React from "react";
import { Card, Tooltip } from "@/components/ui";
import { pipeline } from "../data";

/**
 * Pipeline overview (Module 12). A single horizontal stacked bar showing the
 * distribution of candidates across stages, in the darker base colors of the
 * Module 5 chip palette. Segments animate their width from 0 on first paint over
 * 600ms; hovering a segment reveals a count tooltip.
 */
export function PipelineOverview() {
  const total = pipeline.reduce((sum, s) => sum + s.count, 0);

  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMounted(true);
      return;
    }
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Card>
      <Card.Header>
        <Card.Title className="text-base">Pipeline overview</Card.Title>
        <Card.Description>
          {total} candidates across all open roles.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface-2">
          {pipeline.map((segment) => (
            <Tooltip
              key={segment.stage}
              content={`${segment.stage}: ${segment.count}`}
            >
              <div
                role="img"
                aria-label={`${segment.stage}: ${segment.count} candidates`}
                className="h-full transition-[width] [transition-duration:600ms] ease-ease first:rounded-l-full last:rounded-r-full"
                style={{
                  width: mounted ? `${(segment.count / total) * 100}%` : "0%",
                  backgroundColor: segment.color,
                }}
              />
            </Tooltip>
          ))}
        </div>

        {/* Legend */}
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {pipeline.map((segment) => (
            <li
              key={segment.stage}
              className="flex items-center gap-2 text-sm text-ink-2"
            >
              <span
                aria-hidden
                className="size-2.5 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
              {segment.stage}
              <span className="tabular-nums text-muted">{segment.count}</span>
            </li>
          ))}
        </ul>
      </Card.Body>
    </Card>
  );
}
