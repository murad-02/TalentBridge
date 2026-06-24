import * as React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { coach } from "./data";

/**
 * Career Coach widget (Module 5). A single suggestion card with one primary
 * action, then two ghost links. Calm and specific — no motivational filler.
 */
export function CoachWidget() {
  return (
    <Card>
      <Card.Header className="flex-row items-center gap-2">
        <Sparkles
          strokeWidth={1.75}
          className="size-4 text-accent"
          aria-hidden
        />
        <Card.Title className="text-base">Career Coach</Card.Title>
      </Card.Header>
      <Card.Body className="space-y-4">
        <div className="rounded-lg border border-border-subtle bg-surface-2 p-4">
          <p className="text-sm text-ink-2">{coach.suggestion}</p>
          <Button asChild size="sm" className="mt-3">
            <Link href="/coach?tab=mock-interview">Start session</Link>
          </Button>
        </div>

        <div className="flex flex-col items-start gap-1">
          <Button asChild variant="ghost" size="sm" className="px-2">
            <Link href="/coach?tab=resume-review">Resume review</Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="px-2">
            <Link href="/coach?tab=salary-prep">Salary negotiation prep</Link>
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
