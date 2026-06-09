"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Module 2: sections enter when scrolled into view — opacity 0 → 1 over 240ms,
 * NO movement (Part 1 §1.8 allows opacity reveals; the spec forbids motion on
 * these). Uses IntersectionObserver, not Framer Motion, per the brief.
 */
export function RevealSection({
  as: Tag = "section",
  className,
  children,
  ...props
}: {
  as?: React.ElementType;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Respect reduced-motion: reveal immediately.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn(
        "transition-opacity [transition-duration:240ms] ease-ease motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
