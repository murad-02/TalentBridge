"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { GreetingStrip } from "@/components/dashboard/greeting-strip";
import { ActiveApplications } from "@/components/dashboard/active-applications";
import { MatchedJobs } from "@/components/dashboard/matched-jobs";
import { ProfileCompleteness } from "@/components/dashboard/profile-completeness";
import { CoachWidget } from "@/components/dashboard/coach-widget";
import { LearningCard } from "@/components/dashboard/learning-card";

/**
 * Job seeker dashboard (Module 5). Two columns on desktop — main 65% / widgets
 * 35% — collapsing to a single column on mobile. The left column fades up 4px
 * with a 60ms stagger over 200ms each, capped at the first three cards (§1.8).
 */
const leftStagger = {
  initial: { opacity: 0, y: 4 },
  animate: { opacity: 1, y: 0 },
} as const;

function LeftItem({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  // Stagger only the first three items per the spec; later items appear at 0ms.
  const delay = (Math.min(index, 2) * 60) / 1000;
  return (
    <motion.div
      variants={leftStagger}
      initial="initial"
      animate="animate"
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_minmax(300px,35%)]">
      {/* Left column — main */}
      <div className="flex flex-col gap-6">
        <LeftItem index={0}>
          <GreetingStrip />
        </LeftItem>
        <LeftItem index={1}>
          <ActiveApplications />
        </LeftItem>
        <LeftItem index={2}>
          <MatchedJobs />
        </LeftItem>
      </div>

      {/* Right column — widgets */}
      <div className="flex flex-col gap-6">
        <ProfileCompleteness />
        <CoachWidget />
        <LearningCard />
      </div>
    </div>
  );
}
