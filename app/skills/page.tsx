import { AppShell } from "@/components/app-shell/app-shell";
import { SkillsIndex } from "@/components/skills/skills-index";

/**
 * Skill assessments index (Module 11). Lives at the top level rather than inside
 * the (app) route group so the taking screen at /skills/[slug]/take can render
 * full-screen without the shell. The index renders the persistent chrome itself.
 */
export const metadata = {
  title: "Skill assessments — TalentBridge",
};

export default function SkillsPage() {
  return (
    <AppShell>
      <SkillsIndex />
    </AppShell>
  );
}
