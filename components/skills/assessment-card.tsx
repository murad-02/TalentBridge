import * as React from "react";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Assessment, Difficulty } from "./data";

const difficultyStyle: Record<Difficulty, string> = {
  Easy: "bg-success-soft text-success",
  Medium: "bg-surface-2 text-ink-2",
  Hard: "bg-warning-soft text-warning",
};

/**
 * Assessment card (Module 11). Renders one of three states — not started,
 * in progress (with a thin progress strip along the bottom edge), or completed
 * (BadgeCheck + score, plus a Verified chip when passed). Hover treatment per
 * the design system (handled by Card `interactive`).
 */
export function AssessmentCard({ assessment }: { assessment: Assessment }) {
  const { title, category, difficulty, minutes, status } = assessment;

  return (
    <Card interactive className="relative flex flex-col overflow-hidden">
      <Card.Body className="flex flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{category}</Badge>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-medium",
              difficultyStyle[difficulty],
            )}
          >
            {difficulty}
          </span>
          <span className="ml-auto text-xs text-muted">{minutes} min</span>
        </div>

        <h3 className="text-base font-semibold text-ink">{title}</h3>

        <div className="mt-auto pt-2">
          {status === "not-started" && (
            <Button asChild variant="secondary" size="sm">
              <Link href={`/skills/${assessment.slug}/take`}>
                Start assessment
              </Link>
            </Button>
          )}

          {status === "in-progress" && (
            <Button asChild size="sm">
              <Link href={`/skills/${assessment.slug}/take`}>Continue</Link>
            </Button>
          )}

          {status === "completed" && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <BadgeCheck
                  strokeWidth={1.75}
                  className="size-5 text-success"
                  aria-hidden
                />
                <span className="text-sm font-semibold tabular-nums text-ink">
                  {assessment.score} / 100
                </span>
              </div>
              {assessment.passed ? (
                <Badge variant="success" className="w-fit">
                  <BadgeCheck strokeWidth={1.75} />
                  Verified
                </Badge>
              ) : (
                <Button asChild variant="ghost" size="sm" className="w-fit px-0">
                  <Link href={`/skills/${assessment.slug}/take`}>Retake</Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </Card.Body>

      {/* Thin progress strip pinned to the bottom edge — in-progress only. */}
      {status === "in-progress" && (
        <div className="absolute inset-x-0 bottom-0 h-1 bg-surface-2">
          <div
            className="h-full bg-ink"
            style={{ width: `${Math.round((assessment.progress ?? 0) * 100)}%` }}
            aria-hidden
          />
        </div>
      )}
    </Card>
  );
}
