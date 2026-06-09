import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui";
import { microLesson } from "./data";

/**
 * Today's micro-lesson widget (Module 5). A short lesson title and a primary
 * text link to read it.
 */
export function LearningCard() {
  return (
    <Card>
      <Card.Body>
        <p className="text-xs font-medium uppercase tracking-widest text-muted">
          Today&apos;s micro-lesson — {microLesson.duration}
        </p>
        <h3 className="mt-2 text-base font-semibold text-ink">
          {microLesson.title}
        </h3>
        <Link
          href="/learn/today"
          className="mt-3 inline-flex items-center gap-1 rounded-sm text-sm font-medium text-ink transition-colors duration-fast hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          Read now
          <ArrowRight strokeWidth={1.75} className="size-4" aria-hidden />
        </Link>
      </Card.Body>
    </Card>
  );
}
