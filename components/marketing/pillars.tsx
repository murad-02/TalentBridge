import { Clock, Compass, ShieldCheck, Target } from "lucide-react";
import { Card, CardBody } from "@/components/ui";
import { RevealSection } from "./reveal-section";

const pillars = [
  {
    icon: Target,
    title: "Intelligent two-way matching",
    description:
      "Roles ranked by genuine fit — skills, goals, and preferences on both sides, not keyword overlap.",
  },
  {
    icon: Compass,
    title: "Career guidance, built in",
    description:
      "Mock interviews, résumé reviews, and salary prep that meet you where you are in the search.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent accountability",
    description:
      "Verified employers, response-time scores, and real status updates. You always know where you stand.",
  },
  {
    icon: Clock,
    title: "Features that respect your time",
    description:
      "No fake listings, no black holes. Apply once, track everything, and skip the busywork.",
  },
];

/**
 * Module 2 — Section 3. Four pillars. Cards hover per §1.8 (border-strong +
 * subtle shadow, no scale, no glow). Each icon rotates exactly 6 degrees on
 * hover over 200ms — subtle, not playful.
 */
export function Pillars() {
  return (
    <RevealSection
      id="career-guide"
      className="border-t border-border bg-paper"
    >
      <div className="mx-auto max-w-container px-6 py-20">
        <p className="text-xs font-medium uppercase tracking-widest text-muted">
          How it works
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-ink">
          How TalentBridge solves it.
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, description }) => (
            <Card key={title} interactive className="group">
              <CardBody>
                <div className="flex size-10 items-center justify-center rounded-lg bg-surface-2 text-ink">
                  <Icon
                    className="size-6 transition-transform duration-200 ease-ease group-hover:rotate-6"
                    strokeWidth={1.75}
                  />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-base text-ink-2 leading-relaxed">
                  {description}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
