/**
 * Mock data for the job-seeker dashboard (Module 5). Static and deterministic so
 * the page renders identically on server and client (no hydration drift). Real
 * data would arrive from the API in a later module.
 */

export const currentUser = {
  firstName: "Alex",
  fullName: "Alex Morgan",
  email: "alex.morgan@example.com",
};

export const summary = {
  activeApplications: 3,
  newMatches: 12,
};

export type ApplicationStage =
  | "Applied"
  | "Reviewing"
  | "Interview scheduled"
  | "Offer";

export interface ApplicationRow {
  id: string;
  role: string;
  company: string;
  stage: ApplicationStage;
}

export const activeApplications: ApplicationRow[] = [
  {
    id: "app-1",
    role: "Senior Product Designer",
    company: "Northwind",
    stage: "Interview scheduled",
  },
  {
    id: "app-2",
    role: "Design Systems Lead",
    company: "Cartograph",
    stage: "Reviewing",
  },
  {
    id: "app-3",
    role: "Staff UX Designer",
    company: "Meridian Labs",
    stage: "Applied",
  },
];

export type JobTab = "best" | "new" | "saved";

export interface JobMatch {
  id: string;
  role: string;
  company: string;
  salary: string;
  location: string;
  remote: boolean;
  workType: string;
  score: number;
  skills: string[];
}

export const jobMatches: Record<JobTab, JobMatch[]> = {
  best: [
    {
      id: "job-1",
      role: "Principal Product Designer",
      company: "Lumen",
      salary: "$165k – $195k",
      location: "Remote",
      remote: true,
      workType: "Full-time",
      score: 96,
      skills: ["Design systems", "Prototyping", "Research"],
    },
    {
      id: "job-2",
      role: "Lead UX Designer",
      company: "Fathom",
      salary: "$150k – $180k",
      location: "New York, NY",
      remote: false,
      workType: "Full-time",
      score: 92,
      skills: ["Figma", "Interaction design", "Accessibility"],
    },
    {
      id: "job-3",
      role: "Senior Product Designer",
      company: "Harbor",
      salary: "$140k – $170k",
      location: "Remote",
      remote: true,
      workType: "Full-time",
      score: 88,
      skills: ["Product strategy", "Design systems", "UX writing"],
    },
    {
      id: "job-4",
      role: "Design Systems Engineer",
      company: "Quill",
      salary: "$155k – $185k",
      location: "Austin, TX",
      remote: false,
      workType: "Contract",
      score: 84,
      skills: ["Tokens", "React", "Documentation"],
    },
    {
      id: "job-5",
      role: "UX Lead, Platform",
      company: "Beacon",
      salary: "$145k – $175k",
      location: "Remote",
      remote: true,
      workType: "Full-time",
      score: 81,
      skills: ["Systems thinking", "Mentorship", "Prototyping"],
    },
  ],
  new: [
    {
      id: "job-6",
      role: "Senior Interaction Designer",
      company: "Vellum",
      salary: "$135k – $160k",
      location: "Remote",
      remote: true,
      workType: "Full-time",
      score: 90,
      skills: ["Motion", "Prototyping", "Figma"],
    },
    {
      id: "job-7",
      role: "Product Designer, Growth",
      company: "Tidewater",
      salary: "$130k – $155k",
      location: "Seattle, WA",
      remote: false,
      workType: "Full-time",
      score: 86,
      skills: ["Experimentation", "Analytics", "UX writing"],
    },
    {
      id: "job-8",
      role: "Design Lead, Mobile",
      company: "Cinder",
      salary: "$150k – $175k",
      location: "Remote",
      remote: true,
      workType: "Full-time",
      score: 83,
      skills: ["iOS", "Design systems", "Research"],
    },
    {
      id: "job-9",
      role: "Senior UX Researcher",
      company: "Orchard",
      salary: "$140k – $165k",
      location: "Boston, MA",
      remote: false,
      workType: "Full-time",
      score: 79,
      skills: ["Qual research", "Synthesis", "Workshops"],
    },
    {
      id: "job-10",
      role: "Product Designer",
      company: "Slate",
      salary: "$125k – $150k",
      location: "Remote",
      remote: true,
      workType: "Part-time",
      score: 76,
      skills: ["Figma", "Branding", "Prototyping"],
    },
  ],
  saved: [
    {
      id: "job-11",
      role: "Head of Design",
      company: "Foundry",
      salary: "$190k – $230k",
      location: "Remote",
      remote: true,
      workType: "Full-time",
      score: 87,
      skills: ["Leadership", "Strategy", "Hiring"],
    },
    {
      id: "job-12",
      role: "Staff Product Designer",
      company: "Cobalt",
      salary: "$160k – $190k",
      location: "San Francisco, CA",
      remote: false,
      workType: "Full-time",
      score: 82,
      skills: ["Design systems", "0→1", "Prototyping"],
    },
  ],
};

export interface ProfileTask {
  id: string;
  label: string;
  done: boolean;
  href: string;
}

export const profileCompleteness = {
  percent: 78,
  tasks: [
    { id: "video", label: "Add a video pitch", done: false, href: "/profile#video" },
    {
      id: "assessment",
      label: "Take a skill assessment",
      done: false,
      href: "/profile#assessment",
    },
    {
      id: "experience",
      label: "Add a second work experience",
      done: false,
      href: "/profile#experience",
    },
  ] satisfies ProfileTask[],
};

export const coach = {
  company: "Northwind",
  suggestion:
    "Tomorrow's interview at Northwind? Run a 15-minute mock interview.",
};

export const microLesson = {
  duration: "5 min",
  title: "How to talk about salary before the first call",
};
