"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import {
  AppleMark,
  GoogleMark,
  LinkedInMark,
} from "@/components/icons/brand-icons";
import { cn } from "@/lib/utils";

/**
 * Module 3 OAuth row. Full-width outlined buttons, brand mark on the left,
 * label centered, 8px gap. No gradient on the Google button — standard G mark
 * on a white surface. Clicking shows the same inline-spinner pattern as the
 * primary button.
 */
const providers = [
  { id: "google", label: "Continue with Google", Mark: GoogleMark },
  { id: "linkedin", label: "Continue with LinkedIn", Mark: LinkedInMark },
  { id: "apple", label: "Continue with Apple", Mark: AppleMark },
] as const;

export function OAuthButtons() {
  const [loading, setLoading] = React.useState<string | null>(null);

  const handleClick = (id: string) => {
    setLoading(id);
    // Simulated OAuth round-trip; real provider wiring lands later.
    setTimeout(() => setLoading(null), 1600);
  };

  return (
    <div className="flex flex-col gap-2">
      {providers.map(({ id, label, Mark }) => {
        const isLoading = loading === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => handleClick(id)}
            disabled={Boolean(loading)}
            aria-busy={isLoading || undefined}
            className={cn(
              "relative flex h-10 w-full items-center justify-center rounded-lg border border-border-strong bg-surface text-sm font-medium text-ink transition-colors duration-fast ease-ease",
              "hover:border-ink hover:bg-surface-2",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
              "disabled:pointer-events-none disabled:opacity-60",
            )}
          >
            {isLoading ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : (
              <>
                <span className="absolute left-3 flex items-center">
                  <Mark />
                </span>
                {label}
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}
