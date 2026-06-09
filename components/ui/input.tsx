"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Renders the danger border + sets aria-invalid. */
  invalid?: boolean;
}

/** Input — §1.6 (4px radius), §1.12 (focus ring). */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", invalid, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        "peer flex h-10 w-full rounded-sm border bg-surface px-3 text-base text-ink transition-colors duration-fast ease-ease",
        "placeholder:text-muted-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        "disabled:cursor-not-allowed disabled:bg-surface-2 disabled:opacity-60",
        invalid
          ? "border-danger focus-visible:ring-danger"
          : "border-border-strong hover:border-ink/40",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

/** Helper / error text shown below an input — §1.11 voice for errors. */
const FieldHint = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement> & { error?: boolean }
>(({ className, error, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      "text-sm",
      error ? "text-danger" : "text-muted",
      className,
    )}
    {...props}
  />
));
FieldHint.displayName = "FieldHint";

export { Input, FieldHint };
