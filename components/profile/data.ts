/**
 * Profile / resume dataset (Module 9). The master profile doubles as the user's
 * living resume. Static seed data; the page holds it in state and the inline
 * editors mutate it in memory (no persistence layer yet).
 */

export type Visibility = "public" | "recruiters" | "hidden";

export const VISIBILITY_LABEL: Record<Visibility, string> = {
  public: "Public",
  recruiters: "Recruiters only",
  hidden: "Hidden",
};

/** Experience and Education share one shape (title + organization + dates). */
export interface Entry {
  id: string;
  title: string;
  org: string;
  start: string;
  end: string;
  current?: boolean;
  description: string;
}

export interface Skill {
  name: string;
  /** Earned via a Module 11 assessment — shown with a BadgeCheck. */
  verified?: boolean;
}

export const LANGUAGE_LEVELS = [
  "Native",
  "Fluent",
  "Conversational",
  "Basic",
] as const;
export type LanguageLevel = (typeof LANGUAGE_LEVELS)[number];

export interface Language {
  id: string;
  name: string;
  level: LanguageLevel;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  link: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface VideoPitch {
  recorded: boolean;
  length?: string;
}

export interface CompletenessTask {
  id: string;
  label: string;
  done: boolean;
  /** Section id to scroll to. */
  target: string;
}

export interface Profile {
  name: string;
  headline: string;
  location: string;
  visibility: Visibility;
  stealth: boolean;
  about: string;
  experience: Entry[];
  education: Entry[];
  skills: Skill[];
  languages: Language[];
  portfolio: Project[];
  video: VideoPitch;
  certifications: Certification[];
}

export const initialProfile: Profile = {
  name: "Alex Morgan",
  headline: "Senior Product Designer — systems, platforms, 0→1",
  location: "Remote · San Francisco, CA",
  visibility: "recruiters",
  stealth: true,
  about:
    "Product designer with eight years on complex software — design systems, platform tooling, and a few 0→1 bets. I favor depth over breadth, write to think, and care about the craft at the pixel level without losing the thread on the problem.",
  experience: [
    {
      id: "exp-1",
      title: "Senior Product Designer",
      org: "Cartograph",
      start: "2022",
      end: "Present",
      current: true,
      description:
        "Own design for the platform area — tokens, components, and the internal tools the whole product is built on. Led the migration to a single design system across three product lines.",
    },
    {
      id: "exp-2",
      title: "Product Designer",
      org: "Northwind",
      start: "2019",
      end: "2022",
      description:
        "Shipped the onboarding and billing surfaces end to end. Partnered with research to cut activation drop-off by a third.",
    },
  ],
  education: [
    {
      id: "edu-1",
      title: "B.F.A., Interaction Design",
      org: "California College of the Arts",
      start: "2013",
      end: "2017",
      description: "Focus on systems and typography. Senior thesis on calm interfaces.",
    },
  ],
  skills: [
    { name: "Design systems", verified: true },
    { name: "Prototyping", verified: true },
    { name: "User research" },
    { name: "Figma" },
    { name: "Interaction design" },
    { name: "Accessibility" },
    { name: "UX writing" },
  ],
  languages: [
    { id: "lang-1", name: "English", level: "Native" },
    { id: "lang-2", name: "Spanish", level: "Conversational" },
  ],
  portfolio: [
    { id: "proj-1", title: "Atlas Design System", role: "Lead designer", link: "https://example.com/atlas" },
    { id: "proj-2", title: "Billing redesign", role: "Product designer", link: "https://example.com/billing" },
  ],
  video: { recorded: false },
  certifications: [
    { id: "cert-1", name: "Accessibility Specialist (CPACC)", issuer: "IAAP", year: "2024" },
  ],
};

/** Profile completeness — percent + the remaining next actions (Module 5 parity). */
export function completeness(profile: Profile): {
  percent: number;
  tasks: CompletenessTask[];
} {
  const tasks: CompletenessTask[] = [
    {
      id: "video",
      label: "Add a video pitch",
      done: profile.video.recorded,
      target: "video",
    },
    {
      id: "assessment",
      label: "Verify a second skill",
      done: profile.skills.filter((s) => s.verified).length >= 2,
      target: "skills",
    },
    {
      id: "experience",
      label: "Add a third work experience",
      done: profile.experience.length >= 3,
      target: "experience",
    },
  ];
  const done = tasks.filter((t) => t.done).length;
  // Base 70% for the filled-out core, +10% per completed task.
  const percent = Math.min(100, 70 + done * 10);
  return { percent, tasks };
}
