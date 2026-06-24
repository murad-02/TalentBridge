import * as React from "react";
import { Lightbulb } from "lucide-react";
import { Card } from "@/components/ui";
import { KarmaRing } from "../karma-ring";
import { karma } from "../data";

/**
 * Karma callout (Module 12). Always visible — accountability is a feature, not
 * an afterthought. Shows the overall score ring, a factor breakdown, and one or
 * two specific, actionable suggestions.
 */
export function KarmaCard() {
  return (
    <Card>
      <Card.Header>
        <Card.Title className="text-base">Your Karma</Card.Title>
        <Card.Description>
          How candidates experience your hiring.
        </Card.Description>
      </Card.Header>
      <Card.Body className="space-y-5">
        <div className="flex items-center gap-4">
          <KarmaRing value={karma.overall} size={88} />
          <div>
            <p className="text-sm text-ink-2">
              <span className="font-semibold text-ink">Top 25%</span> of
              employers
            </p>
            <p className="text-xs text-muted">Updated daily</p>
          </div>
        </div>

        <ul className="space-y-3">
          {karma.factors.map((f) => (
            <li key={f.label}>
              <div className="mb-1 flex items-center justify-between text-sm">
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

        <div className="space-y-2 border-t border-border-subtle pt-4">
          {karma.suggestions.map((s, i) => (
            <div key={i} className="flex gap-2.5">
              <Lightbulb
                strokeWidth={1.75}
                className="mt-0.5 size-4 shrink-0 text-warning"
                aria-hidden
              />
              <p className="text-sm leading-relaxed text-ink-2">{s}</p>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}
