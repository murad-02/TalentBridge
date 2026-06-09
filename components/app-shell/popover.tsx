"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Popover — a lightweight anchored menu for the sidebar user control and the
 * top-bar notification/avatar menus (Module 5). We avoid pulling in another
 * Radix package; this keeps the dependency surface small while still honouring
 * §1.12: closes on Esc, closes on outside click, and returns focus to the
 * trigger on close. Overlay shadow per §1.7.
 */
export interface PopoverProps {
  trigger: (props: {
    ref: React.RefObject<HTMLButtonElement | null>;
    onClick: () => void;
    "aria-expanded": boolean;
    "aria-haspopup": "menu";
  }) => React.ReactNode;
  children: React.ReactNode;
  /** Corner the panel anchors to relative to the trigger. */
  align?: "start" | "end";
  /** Vertical placement of the panel relative to the trigger. */
  side?: "top" | "bottom";
  className?: string;
}

export function Popover({
  trigger,
  children,
  align = "start",
  side = "bottom",
  className,
}: PopoverProps) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        !panelRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="relative">
      {trigger({
        ref: triggerRef,
        onClick: () => setOpen((v) => !v),
        "aria-expanded": open,
        "aria-haspopup": "menu",
      })}
      {open && (
        <div
          ref={panelRef}
          role="menu"
          className={cn(
            "absolute z-50 min-w-[200px] rounded-lg border border-border bg-surface p-1 shadow-overlay",
            "animate-fade-up [animation-duration:150ms]",
            side === "bottom" ? "top-[calc(100%+8px)]" : "bottom-[calc(100%+8px)]",
            align === "start" ? "left-0" : "right-0",
            className,
          )}
          // Close the menu after an item is chosen and hand focus back.
          onClick={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/** A row inside a Popover menu. Renders a button by default, or set `asChild`
 * to apply the menu-item styling to a caller-provided element (e.g. a Link). */
export const PopoverItem = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    destructive?: boolean;
    asChild?: boolean;
  }
>(({ className, destructive, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return (
  <Comp
    ref={ref}
    role="menuitem"
    {...(asChild ? {} : { type: "button" })}
    className={cn(
      "flex w-full items-center gap-2.5 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors duration-fast ease-ease",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface",
      destructive
        ? "text-danger hover:bg-danger-soft"
        : "text-ink-2 hover:bg-surface-2 hover:text-ink",
      "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted",
      className,
    )}
    {...props}
  />
  );
});
PopoverItem.displayName = "PopoverItem";

export const PopoverSeparator = () => (
  <div className="my-1 h-px bg-border-subtle" role="separator" />
);
