import { Card, CardBody } from "@/components/ui";
import { RevealSection } from "./reveal-section";

const stats = [
  {
    stat: "112% increase",
    detail: "in ghosting since 2020",
    source: "Glassdoor",
  },
  {
    stat: "3 in 5 candidates",
    detail: "report encountering fake listings",
    source: "Greenhouse, 2024",
  },
  {
    stat: "3–13% response rate",
    detail: "on LinkedIn applications",
    source: "Industry data",
  },
];

/**
 * Module 2 — Section 2. Editorial copy block: eyebrow, headline, two columns
 * (candidate vs employer experience), then a row of three statistic cards.
 */
export function Problem() {
  return (
    <RevealSection id="product" className="border-t border-border bg-paper">
      <div className="mx-auto max-w-container px-6 py-20">
        <p className="text-xs font-medium uppercase tracking-widest text-muted">
          Why this exists
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-ink">
          Hiring is broken on both sides.
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-ink">
              For the candidate
            </h3>
            <p className="mt-3 max-w-reading text-base text-ink-2 leading-relaxed">
              You tailor a résumé, write a thoughtful note, and submit it into a
              void. Weeks pass with no reply. Listings turn out to be filled, or
              never real. The advice you find is generic, and the few people who
              respond rarely tell you where you actually stand. The work of
              looking for work has become a second unpaid job.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-ink">
              For the employer
            </h3>
            <p className="mt-3 max-w-reading text-base text-ink-2 leading-relaxed">
              You post one role and receive hundreds of loosely matched
              applications. Keyword filters miss good people and let weak ones
              through. Coordinating reviews is slow, feedback falls through the
              cracks, and strong candidates accept other offers before you reach
              them. Hiring well takes time you do not have.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {stats.map((item) => (
            <Card key={item.source}>
              <CardBody>
                <p className="text-2xl font-bold tracking-tight text-ink">
                  {item.stat}
                </p>
                <p className="mt-1 text-base text-ink-2">{item.detail}</p>
                <p className="mt-3 text-sm text-muted">{item.source}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
