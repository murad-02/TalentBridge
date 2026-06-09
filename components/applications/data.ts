/**
 * Application tracker dataset (Module 8). Static and deterministic so the board
 * and list render identically on server and client. "Today" is treated as the
 * platform's current date (2026-06-09); all day counts and labels are authored
 * relative to that so nothing drifts at runtime.
 */

export const STAGES = [
  "Applied",
  "Reviewing",
  "Interview",
  "Offer",
  "Closed",
] as const;
export type Stage = (typeof STAGES)[number];

/** Stage > 7 days with no movement is considered stalled (warning dot + filter). */
export const STALE_DAYS = 7;

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  body?: string;
}

export interface Application {
  id: string;
  role: string;
  company: string;
  stage: Stage;
  /** Days the card has sat in its current stage (drives the >7d warning dot). */
  daysInStage: number;
  /** Days since any activity (drives the "Last activity" column + "This week"). */
  lastActivityDays: number;
  contact?: { name: string };
  appliedDate: string;
  recruiter?: { name: string; email: string };
  /** Employer's average response time, in days. */
  avgResponseDays: number;
  expectedResponse: string;
  /** AI next-step suggestion (mocked). */
  nextStep: string;
  timeline: TimelineEvent[];
  resumeVersion: string;
  coverLetter?: string;
  /** Reached a final-round stage — eligible for the ghosting flow after 14 days. */
  isFinalRound: boolean;
}

export function daysLabel(days: number): string {
  if (days <= 0) return "Today";
  if (days === 1) return "1 day";
  if (days < 7) return `${days} days`;
  if (days < 14) return "1 week";
  return `${Math.floor(days / 7)} weeks`;
}

export function activityLabel(days: number): string {
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 14) return "1 week ago";
  return `${Math.floor(days / 7)} weeks ago`;
}

export const applications: Application[] = [
  {
    id: "app-1",
    role: "Senior Product Designer",
    company: "Northwind",
    stage: "Interview",
    daysInStage: 3,
    lastActivityDays: 1,
    contact: { name: "Dana Cole" },
    appliedDate: "May 21, 2026",
    recruiter: { name: "Dana Cole", email: "dana.cole@northwind.com" },
    avgResponseDays: 4,
    expectedResponse: "By Jun 11, 2026",
    nextStep:
      "Your onsite is in 2 days. Run a 15-minute mock interview and prepare two portfolio walk-throughs.",
    timeline: [
      { id: "e1", date: "Jun 8, 2026", title: "Interview scheduled", body: "Onsite loop set for Jun 11." },
      { id: "e2", date: "Jun 2, 2026", title: "Recruiter screen completed" },
      { id: "e3", date: "May 27, 2026", title: "Recruiter viewed your profile" },
      { id: "e4", date: "May 21, 2026", title: "Application submitted" },
    ],
    resumeVersion: "Resume — Product Design v4",
    coverLetter: "Cover letter — Northwind",
    isFinalRound: true,
  },
  {
    id: "app-2",
    role: "Design Systems Lead",
    company: "Cartograph",
    stage: "Reviewing",
    daysInStage: 9,
    lastActivityDays: 9,
    contact: { name: "Ravi Shah" },
    appliedDate: "May 28, 2026",
    recruiter: { name: "Ravi Shah", email: "ravi@cartograph.io" },
    avgResponseDays: 6,
    expectedResponse: "By Jun 12, 2026",
    nextStep:
      "It's been 9 days with no movement. A short, specific follow-up note is reasonable now.",
    timeline: [
      { id: "e1", date: "May 31, 2026", title: "Recruiter viewed your profile" },
      { id: "e2", date: "May 28, 2026", title: "Application submitted" },
    ],
    resumeVersion: "Resume — Design Systems v2",
    isFinalRound: false,
  },
  {
    id: "app-3",
    role: "Staff UX Designer",
    company: "Meridian Labs",
    stage: "Applied",
    daysInStage: 2,
    lastActivityDays: 2,
    appliedDate: "Jun 7, 2026",
    avgResponseDays: 5,
    expectedResponse: "By Jun 12, 2026",
    nextStep: "Newly applied. No action needed yet — most teams respond within 5 days.",
    timeline: [{ id: "e1", date: "Jun 7, 2026", title: "Application submitted" }],
    resumeVersion: "Resume — Product Design v4",
    isFinalRound: false,
  },
  {
    id: "app-4",
    role: "Principal Designer",
    company: "Lumen",
    stage: "Offer",
    daysInStage: 1,
    lastActivityDays: 1,
    contact: { name: "Mara Quinn" },
    appliedDate: "May 4, 2026",
    recruiter: { name: "Mara Quinn", email: "mara.quinn@lumen.com" },
    avgResponseDays: 3,
    expectedResponse: "Offer received",
    nextStep:
      "You have an offer. Open Salary prep to build a negotiation script before you respond.",
    timeline: [
      { id: "e1", date: "Jun 8, 2026", title: "Offer extended", body: "$182k base + equity." },
      { id: "e2", date: "Jun 1, 2026", title: "Final round completed" },
      { id: "e3", date: "May 20, 2026", title: "Interview scheduled" },
      { id: "e4", date: "May 4, 2026", title: "Application submitted" },
    ],
    resumeVersion: "Resume — Product Design v4",
    coverLetter: "Cover letter — Lumen",
    isFinalRound: true,
  },
  {
    id: "app-5",
    role: "Product Designer, Growth",
    company: "Tidewater",
    stage: "Reviewing",
    daysInStage: 4,
    lastActivityDays: 4,
    contact: { name: "Sam Ortiz" },
    appliedDate: "Jun 2, 2026",
    avgResponseDays: 7,
    expectedResponse: "By Jun 14, 2026",
    nextStep: "Under review. Expect to hear back within a week based on this team's average.",
    timeline: [
      { id: "e1", date: "Jun 5, 2026", title: "Moved to review" },
      { id: "e2", date: "Jun 2, 2026", title: "Application submitted" },
    ],
    resumeVersion: "Resume — Product Design v4",
    isFinalRound: false,
  },
  {
    id: "app-6",
    role: "Lead UX Designer",
    company: "Fathom",
    stage: "Interview",
    daysInStage: 8,
    lastActivityDays: 8,
    contact: { name: "Iris Bello" },
    appliedDate: "May 12, 2026",
    recruiter: { name: "Iris Bello", email: "iris.bello@fathom.com" },
    avgResponseDays: 5,
    expectedResponse: "By Jun 13, 2026",
    nextStep:
      "It's been over a week since your first interview. Consider a brief check-in with your recruiter.",
    timeline: [
      { id: "e1", date: "Jun 1, 2026", title: "First interview completed" },
      { id: "e2", date: "May 24, 2026", title: "Interview scheduled" },
      { id: "e3", date: "May 12, 2026", title: "Application submitted" },
    ],
    resumeVersion: "Resume — Product Design v4",
    coverLetter: "Cover letter — Fathom",
    isFinalRound: true,
  },
  {
    id: "app-7",
    role: "Senior Interaction Designer",
    company: "Vellum",
    stage: "Applied",
    daysInStage: 6,
    lastActivityDays: 6,
    appliedDate: "Jun 3, 2026",
    avgResponseDays: 8,
    expectedResponse: "By Jun 17, 2026",
    nextStep: "Applied recently. This team is slower to respond — give it a few more days.",
    timeline: [{ id: "e1", date: "Jun 3, 2026", title: "Application submitted" }],
    resumeVersion: "Resume — Interaction v1",
    isFinalRound: false,
  },
  {
    id: "app-8",
    role: "Product Designer",
    company: "Slate",
    stage: "Closed",
    daysInStage: 5,
    lastActivityDays: 5,
    appliedDate: "May 9, 2026",
    avgResponseDays: 6,
    expectedResponse: "Closed",
    nextStep: "This role was closed. Two similar roles match your profile — browse jobs.",
    timeline: [
      { id: "e1", date: "Jun 4, 2026", title: "Not moving forward", body: "Role filled internally." },
      { id: "e2", date: "May 18, 2026", title: "Moved to review" },
      { id: "e3", date: "May 9, 2026", title: "Application submitted" },
    ],
    resumeVersion: "Resume — Product Design v3",
    isFinalRound: false,
  },
  {
    id: "app-9",
    role: "Design Lead, Mobile",
    company: "Cinder",
    stage: "Reviewing",
    daysInStage: 12,
    lastActivityDays: 12,
    contact: { name: "Theo Park" },
    appliedDate: "May 24, 2026",
    recruiter: { name: "Theo Park", email: "theo.park@cinder.app" },
    avgResponseDays: 5,
    expectedResponse: "Overdue",
    nextStep:
      "Stalled for 12 days, well past this team's 5-day average. A follow-up or moving on are both reasonable.",
    timeline: [
      { id: "e1", date: "May 28, 2026", title: "Recruiter viewed your profile" },
      { id: "e2", date: "May 24, 2026", title: "Application submitted" },
    ],
    resumeVersion: "Resume — Product Design v4",
    isFinalRound: false,
  },
];
