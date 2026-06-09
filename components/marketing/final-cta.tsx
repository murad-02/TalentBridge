import Link from "next/link";
import { Button } from "@/components/ui";
import { RevealSection } from "./reveal-section";

/**
 * Module 2 — Section 5. Split CTA on --surface-2 to break visual rhythm.
 * Vertical 1px divider on desktop; horizontal divider when stacked on mobile.
 */
export function FinalCta() {
  return (
    <RevealSection
      id="employers"
      className="border-t border-border bg-surface-2"
    >
      <div className="mx-auto max-w-container px-6 py-20">
        <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="flex flex-col items-start pb-10 md:pb-0 md:pr-12">
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              Looking for a role?
            </h2>
            <p className="mt-3 max-w-md text-base text-ink-2 leading-relaxed">
              Build a profile once, get matched to roles that fit, and track
              every application without the silence.
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link href="/signup">Browse jobs</Link>
            </Button>
          </div>

          <div className="flex flex-col items-start pt-10 md:pl-12 md:pt-0">
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              Hiring?
            </h2>
            <p className="mt-3 max-w-md text-base text-ink-2 leading-relaxed">
              Reach candidates who actually fit, coordinate reviews in one
              place, and respond before they accept elsewhere.
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link href="/signup">Post a role</Link>
            </Button>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
