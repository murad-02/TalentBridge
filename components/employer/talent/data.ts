/**
 * Mock data for Talent Search + ATS Pipeline (Module 14). Static and
 * deterministic so server and client render identically.
 */

export type WorkStyle = "Remote" | "Hybrid" | "On-site";
export type Availability = "Open now" | "Open in 30 days" | "Passive";
export type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Lead";

export interface CandidateSkill {
  name: string;
  verified: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  headline: string;
  location: string;
  workStyle: WorkStyle;
  skills: CandidateSkill[];
  expectedSalary: number;
  lastActive: string;
  matchScore: number;
  availability: Availability;
  languages: string[];
  experience: ExperienceLevel;
  university: string;
  currentRole: string;
  currentCompany: string;
}

export const candidates: Candidate[] = [
  {
    id: "cand-1",
    name: "Maya Chen",
    headline: "Senior Product Designer · design systems",
    location: "San Francisco, CA",
    workStyle: "Hybrid",
    skills: [
      { name: "Design systems", verified: true },
      { name: "Figma", verified: true },
      { name: "Prototyping", verified: false },
      { name: "Accessibility", verified: true },
    ],
    expectedSalary: 175000,
    lastActive: "2 days ago",
    matchScore: 94,
    availability: "Open now",
    languages: ["English", "Mandarin"],
    experience: "Senior",
    university: "Carnegie Mellon",
    currentRole: "Product Designer",
    currentCompany: "Cartograph",
  },
  {
    id: "cand-2",
    name: "Daniel Rivas",
    headline: "Staff Software Engineer · platform & infra",
    location: "Remote",
    workStyle: "Remote",
    skills: [
      { name: "TypeScript", verified: true },
      { name: "React", verified: true },
      { name: "Node.js", verified: false },
      { name: "AWS", verified: true },
    ],
    expectedSalary: 205000,
    lastActive: "Today",
    matchScore: 88,
    availability: "Open in 30 days",
    languages: ["English", "Spanish"],
    experience: "Lead",
    university: "UT Austin",
    currentRole: "Senior Engineer",
    currentCompany: "Fathom",
  },
  {
    id: "cand-3",
    name: "Priya Nair",
    headline: "Product Manager · B2B SaaS",
    location: "New York, NY",
    workStyle: "On-site",
    skills: [
      { name: "Product strategy", verified: true },
      { name: "Analytics", verified: false },
      { name: "Roadmapping", verified: true },
    ],
    expectedSalary: 185000,
    lastActive: "1 week ago",
    matchScore: 81,
    availability: "Passive",
    languages: ["English", "Hindi"],
    experience: "Senior",
    university: "NYU",
    currentRole: "Product Manager",
    currentCompany: "Beacon",
  },
  {
    id: "cand-4",
    name: "Leah Gold",
    headline: "UX Researcher · qualitative methods",
    location: "Remote",
    workStyle: "Remote",
    skills: [
      { name: "Research", verified: true },
      { name: "Synthesis", verified: true },
      { name: "Workshops", verified: false },
    ],
    expectedSalary: 150000,
    lastActive: "3 days ago",
    matchScore: 76,
    availability: "Open now",
    languages: ["English", "Hebrew"],
    experience: "Mid",
    university: "Michigan",
    currentRole: "UX Researcher",
    currentCompany: "Orchard",
  },
  {
    id: "cand-5",
    name: "Tom Becker",
    headline: "Data Analyst · experimentation",
    location: "Austin, TX",
    workStyle: "Hybrid",
    skills: [
      { name: "SQL", verified: true },
      { name: "Python", verified: false },
      { name: "Statistics", verified: true },
    ],
    expectedSalary: 135000,
    lastActive: "Today",
    matchScore: 72,
    availability: "Open now",
    languages: ["English", "German"],
    experience: "Mid",
    university: "Rice",
    currentRole: "Analyst",
    currentCompany: "Tidewater",
  },
  {
    id: "cand-6",
    name: "Aisha Mahmud",
    headline: "Senior Frontend Engineer · accessibility",
    location: "Remote",
    workStyle: "Remote",
    skills: [
      { name: "React", verified: true },
      { name: "Accessibility", verified: true },
      { name: "CSS", verified: true },
    ],
    expectedSalary: 178000,
    lastActive: "5 hours ago",
    matchScore: 90,
    availability: "Open in 30 days",
    languages: ["English", "Bengali", "Arabic"],
    experience: "Senior",
    university: "Georgia Tech",
    currentRole: "Frontend Engineer",
    currentCompany: "Quill",
  },
];

export const SKILL_OPTIONS = [
  "Design systems",
  "Figma",
  "Prototyping",
  "Accessibility",
  "React",
  "TypeScript",
  "Node.js",
  "AWS",
  "Product strategy",
  "Research",
  "SQL",
  "Python",
];
export const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  "Entry",
  "Mid",
  "Senior",
  "Lead",
];
export const AVAILABILITY_OPTIONS: Availability[] = [
  "Open now",
  "Open in 30 days",
  "Passive",
];
export const WORK_STYLES: WorkStyle[] = ["Remote", "Hybrid", "On-site"];
export const LANGUAGE_OPTIONS = [
  "English",
  "Spanish",
  "Mandarin",
  "Hindi",
  "Arabic",
  "Bengali",
  "German",
];
export const VERIFIED_BADGES = [
  "Design systems",
  "React",
  "TypeScript",
  "Accessibility",
  "SQL",
  "Research",
];

/** Roles the employer can match candidates against / invite them to. */
export const OPEN_ROLES = [
  { id: "role-1", title: "Senior Product Designer" },
  { id: "role-2", title: "Staff Software Engineer" },
  { id: "role-3", title: "Product Manager, Platform" },
  { id: "role-4", title: "Data Analyst" },
];

/* ------------------------------------------------------------------ */
/* Pipeline (ATS)                                                      */
/* ------------------------------------------------------------------ */

export const PIPELINE_STAGES = [
  "Applied",
  "Screening",
  "Interview 1",
  "Interview 2",
  "Offer",
  "Hired",
] as const;
export type PipelineStage = (typeof PIPELINE_STAGES)[number] | "Closed";

/** All board columns, with the Closed column kept separate. */
export const BOARD_COLUMNS: PipelineStage[] = [...PIPELINE_STAGES, "Closed"];

export interface PipelineCandidate {
  id: string;
  name: string;
  currentRole: string;
  currentCompany: string;
  matchScore: number;
  stage: PipelineStage;
  daysInStage: number;
  /** Stealth-mode candidate — role/company hidden. */
  confidential: boolean;
  /** Added from talent search rather than an inbound application. */
  sourced: boolean;
}

export const pipelineCandidates: PipelineCandidate[] = [
  {
    id: "p1",
    name: "Maya Chen",
    currentRole: "Product Designer",
    currentCompany: "Cartograph",
    matchScore: 94,
    stage: "Applied",
    daysInStage: 2,
    confidential: false,
    sourced: false,
  },
  {
    id: "p2",
    name: "Jordan Park",
    currentRole: "Designer",
    currentCompany: "Confidential",
    matchScore: 86,
    stage: "Applied",
    daysInStage: 5,
    confidential: true,
    sourced: false,
  },
  {
    id: "p3",
    name: "Aisha Mahmud",
    currentRole: "Frontend Engineer",
    currentCompany: "Quill",
    matchScore: 90,
    stage: "Screening",
    daysInStage: 3,
    confidential: false,
    sourced: true,
  },
  {
    id: "p4",
    name: "Daniel Rivas",
    currentRole: "Senior Engineer",
    currentCompany: "Fathom",
    matchScore: 88,
    stage: "Interview 1",
    daysInStage: 9,
    confidential: false,
    sourced: false,
  },
  {
    id: "p5",
    name: "Priya Nair",
    currentRole: "Product Manager",
    currentCompany: "Beacon",
    matchScore: 81,
    stage: "Interview 2",
    daysInStage: 4,
    confidential: false,
    sourced: false,
  },
  {
    id: "p6",
    name: "Leah Gold",
    currentRole: "UX Researcher",
    currentCompany: "Orchard",
    matchScore: 76,
    stage: "Offer",
    daysInStage: 1,
    confidential: false,
    sourced: false,
  },
  {
    id: "p7",
    name: "Sam Ortiz",
    currentRole: "Engineer",
    currentCompany: "Lumen",
    matchScore: 70,
    stage: "Closed",
    daysInStage: 12,
    confidential: false,
    sourced: false,
  },
];

export const REJECTION_REASONS = [
  "Not enough experience with a required skill",
  "Hired another candidate",
  "Salary expectations didn't match",
  "Candidate withdrew themselves",
  "Role was put on hold",
];

export interface TeamNote {
  id: string;
  author: string;
  time: string;
  body: string;
}

export const teamNotes: TeamNote[] = [
  {
    id: "n1",
    author: "Sara Okafor",
    time: "2 days ago",
    body: "Strong portfolio. Pushed back thoughtfully on our brief in the screen — good sign.",
  },
  {
    id: "n2",
    author: "Marcus Lee",
    time: "Yesterday",
    body: "@Sara agreed. Let's move to the systems exercise. I can run it Thursday.",
  },
];

export function daysLabel(days: number): string {
  if (days <= 0) return "Today";
  if (days === 1) return "1 day";
  return `${days} days`;
}
