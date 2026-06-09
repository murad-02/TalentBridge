"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardBody, Chip } from "@/components/ui";
import { cn } from "@/lib/utils";

const features = [
  {
    chip: "Accountability",
    title: "Karma & Response Scores",
    description: "See how reliably an employer replies before you apply.",
  },
  {
    chip: "Matching",
    title: "Two-Way Fit Ranking",
    description: "Every role scored against your goals, not just keywords.",
  },
  {
    chip: "Coaching",
    title: "On-Demand Mock Interviews",
    description: "Practice with realistic prompts and structured feedback.",
  },
  {
    chip: "Transparency",
    title: "Verified Listings Only",
    description: "Every role is confirmed real and currently open.",
  },
  {
    chip: "Privacy",
    title: "Stealth Mode",
    description: "Search without your current employer ever seeing you.",
  },
  {
    chip: "Signal",
    title: "Real Application Status",
    description: "Applied, reviewing, interview — never a silent black hole.",
  },
];

/**
 * Module 2 — Section 4. Horizontally scrollable feature strip. Scroll is
 * controlled by left/right buttons only — no autoplay, no infinite scroll.
 */
export function FeatureStrip() {
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = React.useState(false);
  const [canRight, setCanRight] = React.useState(true);

  const updateButtons = React.useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  React.useEffect(() => {
    updateButtons();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      el.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, [updateButtons]);

  const scrollBy = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === "left" ? -304 : 304, behavior: "smooth" });
  };

  return (
    <section id="pricing" className="border-t border-border bg-paper">
      <div className="mx-auto max-w-container px-6 py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              Built different
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-ink">
              Features that earn the word standout.
            </h2>
          </div>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <ScrollButton
              direction="left"
              disabled={!canLeft}
              onClick={() => scrollBy("left")}
            />
            <ScrollButton
              direction="right"
              disabled={!canRight}
              onClick={() => scrollBy("right")}
            />
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="w-[280px] shrink-0 snap-start"
            >
              <CardBody className="flex h-full flex-col">
                <Chip className="self-start">{feature.chip}</Chip>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-base text-ink-2 leading-relaxed">
                  {feature.description}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-end gap-2 sm:hidden">
          <ScrollButton
            direction="left"
            disabled={!canLeft}
            onClick={() => scrollBy("left")}
          />
          <ScrollButton
            direction="right"
            disabled={!canRight}
            onClick={() => scrollBy("right")}
          />
        </div>
      </div>
    </section>
  );
}

function ScrollButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Scroll left" : "Scroll right"}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-lg border border-border-strong bg-surface text-ink transition-colors duration-fast ease-ease",
        "hover:border-ink hover:bg-surface-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        "disabled:pointer-events-none disabled:opacity-40",
      )}
    >
      <Icon className="size-4" strokeWidth={1.75} />
    </button>
  );
}
