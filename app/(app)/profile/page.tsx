"use client";

import * as React from "react";
import { useToast } from "@/components/ui";
import { SummaryCard } from "@/components/profile/summary-card";
import { AboutSection } from "@/components/profile/about-section";
import { EntrySection } from "@/components/profile/entry-section";
import {
  SkillsSection,
  LanguagesSection,
} from "@/components/profile/skills-languages";
import {
  PortfolioSection,
  VideoSection,
  CertificationsSection,
} from "@/components/profile/portfolio-video-certs";
import { ResumeDrawer } from "@/components/profile/resume-drawer";
import {
  initialProfile,
  completeness,
  type Profile,
} from "@/components/profile/data";

export default function ProfilePage() {
  const { toast } = useToast();
  const [profile, setProfile] = React.useState<Profile>(initialProfile);
  const [resumeOpen, setResumeOpen] = React.useState(false);

  const { percent, tasks } = completeness(profile);

  const patch = React.useCallback(
    (p: Partial<Profile>) => setProfile((prev) => ({ ...prev, ...p })),
    [],
  );

  const scrollTo = React.useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[35fr_65fr] lg:items-start">
      <SummaryCard
        profile={profile}
        percent={percent}
        tasks={tasks}
        onDownload={() => setResumeOpen(true)}
        onViewRecruiter={() =>
          toast({
            title: "Recruiter view",
            description:
              "This is how recruiters see your profile based on your visibility settings.",
          })
        }
        onEdit={() => {
          scrollTo("about");
          toast({
            title: "Editing inline",
            description: "Click any section to edit it. Esc cancels, Cmd/Ctrl+S saves.",
          });
        }}
        onTaskClick={scrollTo}
      />

      <div className="flex flex-col gap-6">
        <AboutSection
          value={profile.about}
          onChange={(about) => patch({ about })}
        />

        <EntrySection
          id="experience"
          title="Experience"
          entries={profile.experience}
          onChange={(experience) => patch({ experience })}
          titleLabel="Role title"
          orgLabel="Company"
          currentLabel="I currently work here"
          addLabel="experience"
        />

        <EntrySection
          id="education"
          title="Education"
          entries={profile.education}
          onChange={(education) => patch({ education })}
          titleLabel="Degree"
          orgLabel="School"
          currentLabel="I currently study here"
          addLabel="education"
        />

        <SkillsSection
          skills={profile.skills}
          onChange={(skills) => patch({ skills })}
        />

        <LanguagesSection
          languages={profile.languages}
          onChange={(languages) => patch({ languages })}
        />

        <PortfolioSection
          projects={profile.portfolio}
          onChange={(portfolio) => patch({ portfolio })}
        />

        <VideoSection
          video={profile.video}
          onChange={(video) => patch({ video })}
        />

        <CertificationsSection
          certifications={profile.certifications}
          onChange={(certifications) => patch({ certifications })}
        />
      </div>

      <ResumeDrawer
        profile={profile}
        open={resumeOpen}
        onOpenChange={setResumeOpen}
      />
    </div>
  );
}
