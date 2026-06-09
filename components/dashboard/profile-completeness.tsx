import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { Card, Progress } from "@/components/ui";
import { profileCompleteness } from "./data";

/**
 * Profile completeness widget (Module 5). Title states the percent, a 4px
 * Progress bar, then remaining tasks with checkbox-style icons (filled = done,
 * outline = todo). Each task row links to the relevant profile section.
 */
export function ProfileCompleteness() {
  const { percent, tasks } = profileCompleteness;
  return (
    <Card>
      <Card.Body className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-ink">
            Your profile is {percent}% complete.
          </h3>
          <Progress value={percent} className="mt-3" />
        </div>

        <ul className="space-y-1">
          {tasks.map((task) => (
            <li key={task.id}>
              <Link
                href={task.href}
                className="flex items-center gap-2.5 rounded-sm px-2 py-2 text-sm transition-colors duration-fast hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset"
              >
                {task.done ? (
                  <CheckCircle2
                    strokeWidth={1.75}
                    className="size-4 shrink-0 text-success"
                    aria-hidden
                  />
                ) : (
                  <Circle
                    strokeWidth={1.75}
                    className="size-4 shrink-0 text-muted-2"
                    aria-hidden
                  />
                )}
                <span className="flex-1 text-ink-2">{task.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Card.Body>
    </Card>
  );
}
