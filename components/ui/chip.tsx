"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Chip — Part 1 §1.6 / §1.10. Pill-shaped (rounded-full is reserved for chips
 * and tags, never buttons). Used for tags and filters. Optional removable `x`
 * and a selectable toggle state.
 */
export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  selected?: boolean;
  /** Renders an interactive button shell with focus ring + hover. */
  interactive?: boolean;
  /** Shows a trailing remove control; fires onRemove when clicked. */
  onRemove?: () => void;
  /** Render the chip styling onto the child element (e.g. a <button>). */
  asChild?: boolean;
}

const Chip = React.forwardRef<HTMLSpanElement, ChipProps>(
  (
    { className, selected, interactive, onRemove, asChild, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "span";
    const base = cn(
      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium transition-colors duration-fast ease-ease",
      selected
        ? "border border-ink bg-ink text-paper"
        : "border border-border bg-surface text-ink-2",
      interactive &&
        !selected &&
        "cursor-pointer hover:border-border-strong hover:bg-surface-2",
      interactive &&
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
      className,
    );

    // Slot requires a single child, so asChild chips render their child only
    // (the removable variant uses the default span path).
    if (asChild) {
      return (
        <Comp ref={ref} className={base} {...props}>
          {children}
        </Comp>
      );
    }

    return (
      <span ref={ref} className={base} {...props}>
        {children}
        {onRemove && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            aria-label="Remove"
            className="-mr-1 ml-0.5 inline-flex size-4 items-center justify-center rounded-full text-current opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1"
          >
            <X className="size-3" strokeWidth={2} />
          </button>
        )}
      </span>
    );
  },
);
Chip.displayName = "Chip";

export { Chip };
