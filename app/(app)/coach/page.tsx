import * as React from "react";
import { Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui";
import { CoachTabs } from "@/components/coach/coach-tabs";

/**
 * AI Career Coach (Module 10). A content-dense hub with its own horizontal tab
 * strip — Chat, Mock interview, Resume review, Salary prep, Skills gap, History
 * — synced to the `?tab=` query param. Lives inside the persistent job-seeker
 * shell from Module 5.
 */
export const metadata = {
  title: "Career Coach — TalentBridge",
};

export default function CoachPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Sparkles strokeWidth={1.75} className="size-5 text-accent" aria-hidden />
        <h1 className="text-2xl font-bold tracking-tight text-ink">
          Career Coach
        </h1>
      </div>

      <React.Suspense
        fallback={
          <div className="space-y-4">
            <Skeleton className="h-8 w-full max-w-md" />
            <Skeleton className="h-64 w-full" />
          </div>
        }
      >
        <CoachTabs />
      </React.Suspense>
    </div>
  );
}
