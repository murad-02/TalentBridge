import Link from "next/link";
import { Button } from "@/components/ui";

const proofPoints = [
  { value: "12%", label: "application-to-interview rate" },
  { value: "85%", label: "verified employer response rate" },
  { value: "5", label: "average days to first interview" },
];

/**
 * Module 2 — Hero. Text-first, no image. On load the eyebrow, headline,
 * sub-headline, and CTAs fade up 8px over 200ms with a 40ms stagger. Proof
 * points appear at their final value — no animated counters.
 */
export function Hero() {
  return (
    <section className="mx-auto max-w-container px-6 pb-20 pt-24">
      <div className="max-w-3xl">
        <p
          className="flex animate-fade-up items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted [animation-fill-mode:both]"
          style={{ animationDelay: "0ms" }}
        >
          <span
            className="inline-block size-1.5 rounded-full bg-success"
            aria-hidden
          />
          Now in private beta
        </p>

        <h1
          className="mt-5 animate-fade-up text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl [animation-fill-mode:both]"
          style={{ animationDelay: "40ms" }}
        >
          A career platform built for the people doing the job search.
        </h1>

        <p
          className="mt-5 max-w-2xl animate-fade-up text-lg text-muted leading-relaxed [animation-fill-mode:both]"
          style={{ animationDelay: "80ms" }}
        >
          Intelligent matching. Real career guidance. Transparent hiring. No
          ghosting.
        </p>

        <div
          className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row [animation-fill-mode:both]"
          style={{ animationDelay: "120ms" }}
        >
          <Button asChild size="lg">
            <Link href="/signup">Browse jobs</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="#employers">For employers</Link>
          </Button>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-1 gap-8 border-t border-border pt-10 sm:grid-cols-3">
        {proofPoints.map((point) => (
          <div key={point.label}>
            <dt className="text-3xl font-bold tracking-tight text-ink tabular-nums">
              {point.value}
            </dt>
            <dd className="mt-1 text-sm text-muted">{point.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
