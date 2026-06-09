"use client";

import * as React from "react";
import { currentUser, summary } from "./data";

/**
 * Greeting strip (Module 5). "Good morning, [First name]." — no exclamation,
 * no emoji. The summary line bolds the live numbers in --ink with the rest in
 * --muted. Numbers render at their final value — no count-up (strict
 * constraints). The time-of-day greeting resolves on the client to avoid a
 * server/client hydration mismatch.
 */
function greetingFor(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function GreetingStrip() {
  const [greeting, setGreeting] = React.useState("Good morning");

  React.useEffect(() => {
    setGreeting(greetingFor(new Date().getHours()));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight text-ink">
        {greeting}, {currentUser.firstName}.
      </h2>
      <p className="mt-2 text-base text-muted">
        You have{" "}
        <span className="font-semibold text-ink">
          {summary.activeApplications} applications
        </span>{" "}
        in progress and{" "}
        <span className="font-semibold text-ink">
          {summary.newMatches} new matches
        </span>{" "}
        today.
      </p>
    </div>
  );
}
