"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  resumeReview,
  resumePreview,
  type ResumeSuggestion,
} from "./data";

const categoryStyle: Record<ResumeSuggestion["category"], string> = {
  Clarity: "bg-surface-2 text-ink-2",
  Impact: "bg-accent-soft text-accent-ink",
  Length: "bg-surface-2 text-ink-2",
  Keywords: "bg-accent-soft text-accent-ink",
  ATS: "bg-warning-soft text-warning",
};

export function ResumeReviewTab() {
  const [applied, setApplied] = React.useState<Set<string>>(new Set());

  return (
    <div>
      {/* ATS summary */}
      <Card className="mb-6">
        <Card.Body className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="shrink-0">
            <p className="text-xs uppercase tracking-widest text-muted">
              ATS score
            </p>
            <p className="mt-1 text-3xl font-bold tabular-nums text-ink">
              {resumeReview.atsScore}
              <span className="text-base font-normal text-muted"> / 100</span>
            </p>
          </div>
          <p className="text-sm leading-relaxed text-ink-2 sm:border-l sm:border-border-subtle sm:pl-4">
            {resumeReview.summary}
          </p>
        </Card.Body>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Resume preview */}
        <div>
          <h3 className="mb-3 text-sm font-medium text-muted">Preview</h3>
          <Card>
            <Card.Body className="space-y-5">
              <div>
                <p className="text-lg font-bold text-ink">
                  {resumePreview.name}
                </p>
                <p className="text-sm text-ink-2">{resumePreview.headline}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {resumePreview.contact}
                </p>
              </div>
              {resumePreview.sections.map((section) => (
                <div key={section.heading}>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-muted">
                    {section.heading}
                  </p>
                  {"body" in section && section.body ? (
                    <p className="text-sm leading-relaxed text-ink-2">
                      {section.body}
                    </p>
                  ) : null}
                  {"items" in section && section.items
                    ? section.items.map((item) => (
                        <div key={item.title} className="mb-3 last:mb-0">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-sm font-medium text-ink">
                              {item.title}
                            </p>
                            <p className="shrink-0 text-xs text-muted">
                              {item.meta}
                            </p>
                          </div>
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-sm text-ink-2">
                            {item.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))
                    : null}
                </div>
              ))}
            </Card.Body>
          </Card>
        </div>

        {/* Suggestions */}
        <div>
          <h3 className="mb-3 text-sm font-medium text-muted">
            {resumeReview.suggestions.length} suggestions
          </h3>
          <div className="space-y-3">
            {resumeReview.suggestions.map((s) => {
              const isApplied = applied.has(s.id);
              return (
                <Card key={s.id}>
                  <Card.Body className="space-y-3 py-4">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                        categoryStyle[s.category],
                      )}
                    >
                      {s.category}
                    </span>
                    <p className="text-sm leading-relaxed text-ink-2">
                      {s.text}
                    </p>
                    <div>
                      {isApplied ? (
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                          <Check strokeWidth={1.75} className="size-4" />
                          Applied
                        </span>
                      ) : (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() =>
                            setApplied((prev) => new Set(prev).add(s.id))
                          }
                          data-testid={`coach-resume-apply-${s.id}`}
                        >
                          Apply
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
