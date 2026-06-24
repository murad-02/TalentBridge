import * as React from "react";
import { Card } from "@/components/ui";
import { CountUp } from "./count-up";
import { stats } from "../data";

/**
 * Top stat strip (Module 12). Four operational metric cards. On mobile the strip
 * becomes a horizontal scroll. Numbers count up from 0 over 800ms on first paint.
 */
export function StatStrip() {
  return (
    <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card
          key={stat.id}
          className="min-w-[220px] shrink-0 md:min-w-0"
        >
          <Card.Body className="py-5">
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-1 text-3xl font-bold text-ink">
              <CountUp value={stat.value} />
              {stat.suffix}
            </p>
            {stat.delta && (
              <p className="mt-1 text-xs text-muted">{stat.delta}</p>
            )}
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}
