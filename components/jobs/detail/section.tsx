"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * A left-column content section (Module 7). Sections are separated by 32px and
 * a thin --border-subtle line. When the heading enters the viewport, a small
 * 2px --ink bar fades+grows in next to it (subtle, per §1.8 — opacity + a short
 * height grow, no movement of the text). Reduced-motion users see it immediately.
 */
export function Section({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={cn(
        "border-t border-border-subtle pt-8 first:border-t-0 first:pt-0",
        className,
      )}
    >
      <h2
        ref={ref}
        className="relative mb-4 flex items-center gap-3 text-xl font-bold tracking-tight text-ink"
      >
        <span
          aria-hidden
          className={cn(
            "h-5 w-0.5 origin-center bg-ink transition-[opacity,transform] [transition-duration:320ms] ease-ease motion-reduce:transition-none",
            shown ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
          )}
        />
        {title}
      </h2>
      {children}
    </section>
  );
}
