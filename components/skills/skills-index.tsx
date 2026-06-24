"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Chip, PageHeader } from "@/components/ui";
import { AssessmentCard } from "./assessment-card";
import { assessments, categories, type Category } from "./data";

/**
 * Skill assessments index (Module 11). Category filter chips above a responsive
 * grid (3 / 2 / 1 columns). Cards fade up 4px on first paint with a 60ms
 * stagger, capped at the first six per §1.8.
 */
export function SkillsIndex() {
  const [active, setActive] = React.useState<"All" | Category>("All");

  const visible = React.useMemo(
    () =>
      active === "All"
        ? assessments
        : assessments.filter((a) => a.category === active),
    [active],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Skill assessments"
        description="Short, expert-built assessments. Pass to earn a verified badge that appears on your profile."
      />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <Chip
            key={c}
            asChild
            interactive
            selected={active === c}
            className="cursor-pointer"
          >
            <button
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              data-testid={`skills-filter-${c.toLowerCase()}`}
            >
              {c}
            </button>
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((a, i) => (
          <motion.div
            key={a.slug}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.2,
              ease: [0.4, 0, 0.2, 1],
              delay: (Math.min(i, 5) * 60) / 1000,
            }}
          >
            <AssessmentCard assessment={a} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
