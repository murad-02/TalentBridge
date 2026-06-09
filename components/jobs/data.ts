/**
 * Job search dataset + filter option constants (Module 6). Static and
 * deterministic so server/client render identically. Salaries are stored in
 * thousands (e.g. 165 = $165k) to keep the range slider arithmetic simple.
 */

export const WORK_TYPES = [
  "Full-time",
  "Contract",
  "Part-time",
  "Freelance",
  "Internship",
] as const;
export type WorkType = (typeof WORK_TYPES)[number];

export const EXPERIENCE_LEVELS = [
  "Entry",
  "Mid",
  "Senior",
  "Lead",
  "Executive",
] as const;
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];

export const POSTED_OPTIONS = [
  { value: "today", label: "Today", maxDays: 0 },
  { value: "3d", label: "Last 3 days", maxDays: 3 },
  { value: "week", label: "Last week", maxDays: 7 },
  { value: "anytime", label: "Anytime", maxDays: Infinity },
] as const;
export type PostedKey = (typeof POSTED_OPTIONS)[number]["value"];

/** Suggestions for the location autocomplete (native datalist). */
export const LOCATIONS = [
  "Remote",
  "New York, NY",
  "San Francisco, CA",
  "Seattle, WA",
  "Austin, TX",
  "Boston, MA",
  "Denver, CO",
  "Chicago, IL",
];

export const CURRENCIES = ["USD", "EUR", "GBP", "CAD"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const CURRENCY_SYMBOL: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "C$",
};

/** Slider bounds, in thousands. */
export const SALARY_MIN = 40;
export const SALARY_MAX = 300;
export const SALARY_STEP = 5;

export const MATCH_MIN = 50;
export const MATCH_MAX = 100;

export interface Job {
  id: string;
  role: string;
  company: string;
  location: string;
  remote: boolean;
  salaryMin: number; // thousands
  salaryMax: number; // thousands
  workType: WorkType;
  experience: ExperienceLevel;
  postedDaysAgo: number;
  score: number; // 0–100
  skills: string[];
  requiredTotal: number;
  requiredMatched: number;
  applicants: number;
}

export const jobs: Job[] = [
  {
    id: "job-1",
    role: "Principal Product Designer",
    company: "Lumen",
    location: "Remote",
    remote: true,
    salaryMin: 165,
    salaryMax: 195,
    workType: "Full-time",
    experience: "Lead",
    postedDaysAgo: 0,
    score: 96,
    skills: ["Design systems", "Prototyping", "User research"],
    requiredTotal: 7,
    requiredMatched: 6,
    applicants: 24,
  },
  {
    id: "job-2",
    role: "Lead UX Designer",
    company: "Fathom",
    location: "New York, NY",
    remote: false,
    salaryMin: 150,
    salaryMax: 180,
    workType: "Full-time",
    experience: "Lead",
    postedDaysAgo: 1,
    score: 92,
    skills: ["Figma", "Interaction design", "Accessibility"],
    requiredTotal: 6,
    requiredMatched: 5,
    applicants: 41,
  },
  {
    id: "job-3",
    role: "Senior Product Designer",
    company: "Harbor",
    location: "Remote",
    remote: true,
    salaryMin: 140,
    salaryMax: 170,
    workType: "Full-time",
    experience: "Senior",
    postedDaysAgo: 2,
    score: 88,
    skills: ["Product strategy", "Design systems", "UX writing"],
    requiredTotal: 5,
    requiredMatched: 5,
    applicants: 67,
  },
  {
    id: "job-4",
    role: "Design Systems Engineer",
    company: "Quill",
    location: "Austin, TX",
    remote: false,
    salaryMin: 155,
    salaryMax: 185,
    workType: "Contract",
    experience: "Senior",
    postedDaysAgo: 3,
    score: 84,
    skills: ["Design tokens", "React", "Documentation"],
    requiredTotal: 8,
    requiredMatched: 5,
    applicants: 18,
  },
  {
    id: "job-5",
    role: "UX Lead, Platform",
    company: "Beacon",
    location: "Remote",
    remote: true,
    salaryMin: 145,
    salaryMax: 175,
    workType: "Full-time",
    experience: "Lead",
    postedDaysAgo: 4,
    score: 81,
    skills: ["Systems thinking", "Mentorship", "Prototyping"],
    requiredTotal: 6,
    requiredMatched: 4,
    applicants: 33,
  },
  {
    id: "job-6",
    role: "Senior Interaction Designer",
    company: "Vellum",
    location: "Remote",
    remote: true,
    salaryMin: 135,
    salaryMax: 160,
    workType: "Full-time",
    experience: "Senior",
    postedDaysAgo: 0,
    score: 90,
    skills: ["Motion", "Prototyping", "Figma"],
    requiredTotal: 5,
    requiredMatched: 4,
    applicants: 12,
  },
  {
    id: "job-7",
    role: "Product Designer, Growth",
    company: "Tidewater",
    location: "Seattle, WA",
    remote: false,
    salaryMin: 130,
    salaryMax: 155,
    workType: "Full-time",
    experience: "Mid",
    postedDaysAgo: 1,
    score: 86,
    skills: ["Experimentation", "Analytics", "UX writing"],
    requiredTotal: 6,
    requiredMatched: 4,
    applicants: 52,
  },
  {
    id: "job-8",
    role: "Design Lead, Mobile",
    company: "Cinder",
    location: "Remote",
    remote: true,
    salaryMin: 150,
    salaryMax: 175,
    workType: "Full-time",
    experience: "Lead",
    postedDaysAgo: 5,
    score: 83,
    skills: ["iOS", "Design systems", "User research"],
    requiredTotal: 7,
    requiredMatched: 5,
    applicants: 29,
  },
  {
    id: "job-9",
    role: "Senior UX Researcher",
    company: "Orchard",
    location: "Boston, MA",
    remote: false,
    salaryMin: 140,
    salaryMax: 165,
    workType: "Full-time",
    experience: "Senior",
    postedDaysAgo: 6,
    score: 79,
    skills: ["Qualitative research", "Synthesis", "Workshops"],
    requiredTotal: 5,
    requiredMatched: 3,
    applicants: 21,
  },
  {
    id: "job-10",
    role: "Product Designer",
    company: "Slate",
    location: "Remote",
    remote: true,
    salaryMin: 110,
    salaryMax: 140,
    workType: "Part-time",
    experience: "Mid",
    postedDaysAgo: 2,
    score: 76,
    skills: ["Figma", "Branding", "Prototyping"],
    requiredTotal: 4,
    requiredMatched: 3,
    applicants: 38,
  },
  {
    id: "job-11",
    role: "Head of Design",
    company: "Foundry",
    location: "Remote",
    remote: true,
    salaryMin: 190,
    salaryMax: 230,
    workType: "Full-time",
    experience: "Executive",
    postedDaysAgo: 8,
    score: 87,
    skills: ["Leadership", "Strategy", "Hiring"],
    requiredTotal: 6,
    requiredMatched: 5,
    applicants: 14,
  },
  {
    id: "job-12",
    role: "Staff Product Designer",
    company: "Cobalt",
    location: "San Francisco, CA",
    remote: false,
    salaryMin: 160,
    salaryMax: 190,
    workType: "Full-time",
    experience: "Lead",
    postedDaysAgo: 3,
    score: 82,
    skills: ["Design systems", "0→1 product", "Prototyping"],
    requiredTotal: 7,
    requiredMatched: 4,
    applicants: 46,
  },
  {
    id: "job-13",
    role: "UX Designer",
    company: "Pinewood",
    location: "Remote",
    remote: true,
    salaryMin: 95,
    salaryMax: 120,
    workType: "Freelance",
    experience: "Mid",
    postedDaysAgo: 1,
    score: 73,
    skills: ["Wireframing", "Figma", "Usability testing"],
    requiredTotal: 4,
    requiredMatched: 2,
    applicants: 9,
  },
  {
    id: "job-14",
    role: "Junior Product Designer",
    company: "Maple",
    location: "Denver, CO",
    remote: false,
    salaryMin: 75,
    salaryMax: 95,
    workType: "Full-time",
    experience: "Entry",
    postedDaysAgo: 4,
    score: 68,
    skills: ["Figma", "Visual design", "Prototyping"],
    requiredTotal: 4,
    requiredMatched: 2,
    applicants: 88,
  },
  {
    id: "job-15",
    role: "Design Intern",
    company: "Sprout",
    location: "Remote",
    remote: true,
    salaryMin: 50,
    salaryMax: 65,
    workType: "Internship",
    experience: "Entry",
    postedDaysAgo: 0,
    score: 64,
    skills: ["Figma", "Sketching", "Research"],
    requiredTotal: 3,
    requiredMatched: 2,
    applicants: 134,
  },
  {
    id: "job-16",
    role: "Contract UX Designer",
    company: "Ridge",
    location: "Chicago, IL",
    remote: false,
    salaryMin: 120,
    salaryMax: 150,
    workType: "Contract",
    experience: "Senior",
    postedDaysAgo: 9,
    score: 71,
    skills: ["Figma", "Service design", "Workshops"],
    requiredTotal: 5,
    requiredMatched: 3,
    applicants: 27,
  },
];
