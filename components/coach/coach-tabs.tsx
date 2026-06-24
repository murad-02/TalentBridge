"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui";
import { coachTabs, type CoachTab } from "./data";
import { ChatTab } from "./chat-tab";
import { MockInterviewTab } from "./mock-interview-tab";
import { ResumeReviewTab } from "./resume-review-tab";
import { SalaryPrepTab } from "./salary-prep-tab";
import { SkillsGapTab } from "./skills-gap-tab";
import { HistoryTab } from "./history-tab";

const validTabs = new Set(coachTabs.map((t) => t.value));

function isCoachTab(value: string | null): value is CoachTab {
  return value != null && validTabs.has(value as CoachTab);
}

/**
 * Coach sub-navigation (Module 10): a horizontal underline tab strip whose
 * active tab is synced to the `?tab=` query param so deep links (e.g. from the
 * dashboard coach widget) and browser back/forward work. Only the active tab's
 * content is mounted.
 */
export function CoachTabs() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const param = searchParams.get("tab");
  const active: CoachTab = isCoachTab(param) ? param : "chat";

  function setTab(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <Tabs value={active} onValueChange={setTab} className="w-full">
      <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        <TabsList className="w-max">
          {coachTabs.map((t) => (
            <TabsTrigger
              key={t.value}
              value={t.value}
              data-testid={`coach-tab-${t.value}`}
            >
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value="chat">
        <ChatTab />
      </TabsContent>
      <TabsContent value="mock-interview">
        <MockInterviewTab />
      </TabsContent>
      <TabsContent value="resume-review">
        <ResumeReviewTab />
      </TabsContent>
      <TabsContent value="salary-prep">
        <SalaryPrepTab onRolePlay={() => setTab("chat")} />
      </TabsContent>
      <TabsContent value="skills-gap">
        <SkillsGapTab />
      </TabsContent>
      <TabsContent value="history">
        <HistoryTab />
      </TabsContent>
    </Tabs>
  );
}
