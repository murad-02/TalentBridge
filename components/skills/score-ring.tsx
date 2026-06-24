"use client";

import * as React from "react";

/**
 * ScoreRing — a large (default 192px) circular gauge showing a 0–100% score
 * (Module 11). The arc sweeps from 0 to its value over 800ms ease-out on first
 * paint only; reduced-motion users see the final value immediately.
 */
export function ScoreRing({
  value,
  size = 192,
  stroke = 10,
  passed = true,
}: {
  value: number;
  size?: number;
  stroke?: number;
  passed?: boolean;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const [progress, setProgress] = React.useState(0);
  const animatedRef = React.useRef(false);

  React.useEffect(() => {
    if (animatedRef.current) return;
    animatedRef.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(clamped);
      return;
    }
    const id = requestAnimationFrame(() => setProgress(clamped));
    return () => cancelAnimationFrame(id);
  }, [clamped]);

  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Score ${clamped} out of 100`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={passed ? "var(--success)" : "var(--ink)"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 800ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold tabular-nums text-ink">
          {clamped}%
        </span>
      </span>
    </div>
  );
}
