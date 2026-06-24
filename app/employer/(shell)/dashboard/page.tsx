import * as React from "react";
import { StatStrip } from "@/components/employer/dashboard/stat-strip";
import { PipelineOverview } from "@/components/employer/dashboard/pipeline-overview";
import { ActiveJobsTable } from "@/components/employer/dashboard/active-jobs-table";
import { ActivityFeed } from "@/components/employer/dashboard/activity-feed";
import { KarmaCard } from "@/components/employer/dashboard/karma-card";

/**
 * Employer dashboard (Module 12). An operational home base: a top stat strip,
 * pipeline distribution, the active jobs table, and a two-column lower section
 * with the activity feed alongside the always-visible Karma callout.
 */
export const metadata = {
  title: "Dashboard — TalentBridge for Employers",
};

export default function EmployerDashboardPage() {
  return (
    <div className="space-y-6">
      <StatStrip />
      <PipelineOverview />
      <ActiveJobsTable />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_minmax(300px,35%)]">
        <ActivityFeed />
        <KarmaCard />
      </div>
    </div>
  );
}
