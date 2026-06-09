import { SiteNav } from "@/components/marketing/site-nav";
import { Hero } from "@/components/marketing/hero";
import { Problem } from "@/components/marketing/problem";
import { Pillars } from "@/components/marketing/pillars";
import { FeatureStrip } from "@/components/marketing/feature-strip";
import { FinalCta } from "@/components/marketing/final-cta";
import { SiteFooter } from "@/components/marketing/site-footer";

/**
 * Module 2 — public marketing site. Content-first, no hype. Design system from
 * Module 1. Sections: sticky nav, hero, problem, pillars, feature strip,
 * split CTA, footer.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <Problem />
        <Pillars />
        <FeatureStrip />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
