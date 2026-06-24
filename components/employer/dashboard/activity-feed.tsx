import * as React from "react";
import { FileText, ArrowRightLeft, MessageSquare, CalendarClock } from "lucide-react";
import { Avatar, Card } from "@/components/ui";
import { activity, type ActivityKind } from "../data";

const systemIcon: Record<ActivityKind, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  application: FileText,
  stage: ArrowRightLeft,
  message: MessageSquare,
  interview: CalendarClock,
};

/**
 * Recent activity feed (Module 12). A vertical timeline of hiring events — new
 * applications, stage changes, messages, scheduled interviews. Candidate events
 * use the candidate's avatar; automated events use a system icon.
 */
export function ActivityFeed() {
  return (
    <Card>
      <Card.Header>
        <Card.Title className="text-base">Recent activity</Card.Title>
      </Card.Header>
      <Card.Body>
        <ol className="space-y-4">
          {activity.map((event, i) => {
            const Icon = systemIcon[event.kind];
            const isLast = i === activity.length - 1;
            return (
              <li key={event.id} className="flex gap-3">
                {/* Node + connecting line */}
                <div className="flex flex-col items-center">
                  {event.who ? (
                    <Avatar size="sm" name={event.who} />
                  ) : (
                    <span className="flex size-8 items-center justify-center rounded-full bg-surface-2 text-muted">
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                  )}
                  {!isLast && (
                    <span
                      aria-hidden
                      className="mt-1 w-px flex-1 bg-border"
                    />
                  )}
                </div>
                <div className="min-w-0 pb-1">
                  {event.who && (
                    <span className="text-sm font-medium text-ink">
                      {event.who}{" "}
                    </span>
                  )}
                  <span className="text-sm text-ink-2">{event.title}</span>
                  <p className="mt-0.5 text-xs text-muted">{event.time}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Card.Body>
    </Card>
  );
}
