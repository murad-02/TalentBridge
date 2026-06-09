import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Skeleton — Part 1 §1.2 (use skeletons, not spinner gifs) / §1.8 (subtle
 * 1.5s pulse). Default is a pulse; pass `shimmer` for the sweeping variant.
 */
function Skeleton({
  className,
  shimmer = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { shimmer?: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "rounded-sm bg-surface-2",
        shimmer ? "shimmer-track" : "animate-pulse-subtle",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
