/**
 * Job detail dataset (Module 7). The job search list (./data.ts) carries the
 * summary fields; this module derives the richer detail content — long-form
 * description, required-skill breakdown, employer accountability, similar roles,
 * career trajectory, and "day in the life" videos — deterministically from each
 * Job so the server and client render identically (no hydration drift).
 */

import { jobs, CURRENCY_SYMBOL, type Job, type Currency } from "./data";

/** The signed-in user's skills, used to mark required-skill matches (Module 5/9). */
export const userSkills = [
  "Design systems",
  "Prototyping",
  "User research",
  "Figma",
  "Interaction design",
  "Product strategy",
  "UX writing",
  "Communication",
  "Stakeholder management",
  "Wireframing",
  "Visual design",
  "Design critique",
] as const;

/** Filler pools so a job can present `requiredTotal` skills deterministically. */
const EXTRA_MATCHED = [
  "Figma",
  "Prototyping",
  "Design systems",
  "User research",
  "Communication",
  "Stakeholder management",
  "Wireframing",
  "Visual design",
  "Design critique",
  "UX writing",
];

const GAP_SKILLS = [
  "Service design",
  "Design ops",
  "HTML / CSS",
  "Data visualization",
  "Localization",
  "A/B testing",
  "Motion design",
  "Accessibility audits",
  "Design tokens",
  "Front-end collaboration",
];

/** Numeric seed from a job id like "job-7" → 7. Stable across renders. */
function seed(id: string): number {
  const n = parseInt(id.replace(/\D/g, ""), 10);
  return Number.isFinite(n) ? n : 0;
}

export function postedLabel(days: number): string {
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 14) return "1 week ago";
  return `${Math.floor(days / 7)} weeks ago`;
}

export function salaryRange(job: Job, currency: Currency = "USD"): string {
  const sym = CURRENCY_SYMBOL[currency];
  return `${sym}${job.salaryMin}k – ${sym}${job.salaryMax}k`;
}

export interface RequiredSkill {
  name: string;
  has: boolean;
}

/**
 * Builds the required-skill list for a job: `requiredMatched` skills the user
 * has (drawn from the job's top matches, then a shared pool) followed by the
 * remaining `requiredTotal − requiredMatched` gap skills the user lacks.
 */
export function requiredSkills(job: Job): RequiredSkill[] {
  const seen = new Set<string>();
  const matched: string[] = [];

  for (const s of job.skills) {
    if (matched.length >= job.requiredMatched) break;
    if (!seen.has(s)) {
      matched.push(s);
      seen.add(s);
    }
  }
  for (let i = 0; matched.length < job.requiredMatched && i < EXTRA_MATCHED.length; i++) {
    const s = EXTRA_MATCHED[i];
    if (!seen.has(s)) {
      matched.push(s);
      seen.add(s);
    }
  }

  const gapCount = Math.max(0, job.requiredTotal - matched.length);
  const offset = seed(job.id);
  const gaps: string[] = [];
  for (let j = 0; gaps.length < gapCount && j < GAP_SKILLS.length; j++) {
    const s = GAP_SKILLS[(j + offset) % GAP_SKILLS.length];
    if (!seen.has(s)) {
      gaps.push(s);
      seen.add(s);
    }
  }

  return [
    ...matched.map((name) => ({ name, has: true })),
    ...gaps.map((name) => ({ name, has: false })),
  ];
}

/** One-line strength interpretation shown under the header match ring. */
export function matchInterpretation(job: Job): string {
  const strength =
    job.score >= 90 ? "Excellent match" : job.score >= 80 ? "Strong match" : "Good match";
  return `${strength}. You meet ${job.requiredMatched} of ${job.requiredTotal} required skills.`;
}

export interface EmployerScore {
  score: number;
  percentileLabel: string;
  /** 0–100 bar fill. */
  percentile: number;
  respondsInDays: number;
}

export function employerScore(job: Job): EmployerScore {
  const s = seed(job.id);
  const score = 72 + ((s * 7) % 28); // 72–99, deterministic
  const percentile = Math.min(96, score); // bar fill tracks the score
  const top = score >= 90 ? 10 : score >= 82 ? 25 : 40;
  return {
    score,
    percentile,
    percentileLabel: `Top ${top}% of employers.`,
    respondsInDays: 2 + (s % 6), // 2–7 days
  };
}

export interface TrajectoryNode {
  role: string;
  /** A representative job id to route to (mocked). */
  jobId: string;
}

/** A small 3-node "typical path from this role" flow (mocked). */
export function careerTrajectory(job: Job): TrajectoryNode[] {
  const senior = /lead|principal|staff|head|director/i.test(job.role);
  const next = senior
    ? ["Design Director", "VP of Design"]
    : ["Lead Product Designer", "Design Director"];
  return [
    { role: job.role, jobId: job.id },
    { role: next[0], jobId: "job-11" },
    { role: next[1], jobId: "job-11" },
  ];
}

export interface DayInLifeVideo {
  id: string;
  name: string;
  role: string;
  length: string;
}

/** Up to 2 employee testimonials — present for most companies, absent for some. */
export function dayInLifeVideos(job: Job): DayInLifeVideo[] {
  if (seed(job.id) % 3 === 0) return []; // exercises the "if available" branch
  return [
    { id: `${job.id}-v1`, name: "Priya Nair", role: "Senior Designer", length: "2:14" },
    { id: `${job.id}-v2`, name: "Marcus Lee", role: "Design Manager", length: "1:47" },
  ];
}

/** A short, deterministic company blurb (3 lines). */
export function companyBlurb(job: Job): string {
  return `${job.company} is a product-led team building tools people rely on every day. The design group is small, senior, and trusted with real decisions. Work is calm, deliberate, and shipped in the open.`;
}

/** Three similar roles — other jobs, nearest by match score. */
export function similarRoles(job: Job): Job[] {
  return jobs
    .filter((j) => j.id !== job.id)
    .sort((a, b) => Math.abs(a.score - job.score) - Math.abs(b.score - job.score))
    .slice(0, 3);
}

/** Long-form role description, rendered with prose styles. Mocked but specific. */
export function roleDescription(job: Job): { heading: string; body: string[] }[] {
  return [
    {
      heading: "",
      body: [
        `We're hiring a ${job.role} to join ${job.company}. You'll own meaningful surface area from day one — partnering closely with product and engineering to turn ambiguous problems into shipped, well-crafted work.`,
      ],
    },
    {
      heading: "What you'll do",
      body: [
        "Lead design for a core area of the product, end to end — discovery, exploration, detailed design, and ship.",
        "Partner with research to understand the people who use what we build, and let that evidence shape decisions.",
        "Raise the quality bar through critique, documentation, and a healthy, well-tended design system.",
      ],
    },
    {
      heading: "What we're looking for",
      body: [
        `Several years designing complex ${job.workType.toLowerCase()} software, with a portfolio that shows depth over breadth.`,
        "Strong systems thinking and the craft to back it up at the pixel level.",
        "Clear, low-ego communication — you make the people around you better.",
      ],
    },
  ];
}

export function findJob(slug: string): Job | undefined {
  return jobs.find((j) => j.id === slug);
}
