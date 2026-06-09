"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { Stage } from "./data";

/**
 * Stage chip — same color scheme as Module 5: neutral for Applied; warning /
 * accent / success tints for the later stages; muted for Closed. Status colors
 * live only inside small chips (Part 1 §1.3).
 *
 * When `animateChange` is set, the chip pulses once (scale 1 → 1.05 → 1 over
 * 320ms, §1.8) whenever its stage prop changes — never on first mount.
 */
const STAGE_STYLES: Record<Stage, string> = {
  Applied: "border-border bg-surface-2 text-ink-2",
  Reviewing: "border-transparent bg-warning-soft text-warning",
  Interview: "border-transparent bg-accent-soft text-accent-ink",
  Offer: "border-transparent bg-success-soft text-success",
  Closed: "border-border bg-surface-2 text-muted",
};

export function StageChip({
  stage,
  animateChange = false,
  className,
}: {
  stage: Stage;
  animateChange?: boolean;
  className?: string;
}) {
  const [pulse, setPulse] = React.useState(false);
  const prev = React.useRef(stage);
  const mounted = React.useRef(false);

  React.useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      prev.current = stage;
      return;
    }
    if (prev.current !== stage) {
      prev.current = stage;
      if (animateChange) {
        setPulse(true);
        const t = setTimeout(() => setPulse(false), 340);
        return () => clearTimeout(t);
      }
    }
  }, [stage, animateChange]);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        STAGE_STYLES[stage],
        pulse && "animate-stage-pulse motion-reduce:animate-none",
        className,
      )}
    >
      {stage}
    </span>
  );
}
