/**
 * Mock data for the employer side (Module 12). Static and deterministic so
 * server and client render identically. Real data would come from the API.
 */

export const company = {
  name: "Northwind Labs",
  industry: "Software",
  verified: true,
  contactName: "Sara Okafor",
  contactEmail: "sara@northwindlabs.com",
};

export interface Stat {
  id: string;
  label: string;
  value: number;
  /** Suffix appended after the value (e.g. " days"). */
  suffix?: string;
  /** Secondary line under the value. */
  delta?: string;
}

export const stats: Stat[] = [
  { id: "active-jobs", label: "Active jobs", value: 8, delta: "+1 vs last week" },
  {
    id: "open-applications",
    label: "Open applications",
    value: 142,
    delta: "23 new this week",
  },
  { id: "pending-reviews", label: "Pending reviews", value: 17 },
  {
    id: "response-time",
    label: "Median response time",
    value: 2,
    suffix: " days",
    delta: "Top 25% of employers",
  },
];

/** Pipeline stages reuse Module 5's chip palette, here in darker base colors. */
export type PipelineStage =
  | "Applied"
  | "Reviewing"
  | "Interview"
  | "Offer"
  | "Closed";

export interface PipelineSegment {
  stage: PipelineStage;
  count: number;
  /** CSS color for the segment fill. */
  color: string;
}

export const pipeline: PipelineSegment[] = [
  { stage: "Applied", count: 86, color: "var(--ink-2)" },
  { stage: "Reviewing", count: 34, color: "var(--warning)" },
  { stage: "Interview", count: 18, color: "var(--accent)" },
  { stage: "Offer", count: 6, color: "var(--success)" },
  { stage: "Closed", count: 41, color: "var(--muted-2)" },
];

export interface JobRow {
  id: string;
  title: string;
  posted: string;
  postedSort: number;
  applicants: number;
  inReview: number;
  responseScore: number;
}

export const activeJobs: JobRow[] = [
  {
    id: "j1",
    title: "Senior Product Designer",
    posted: "4 days ago",
    postedSort: 4,
    applicants: 38,
    inReview: 6,
    responseScore: 88,
  },
  {
    id: "j2",
    title: "Staff Software Engineer",
    posted: "1 week ago",
    postedSort: 7,
    applicants: 52,
    inReview: 9,
    responseScore: 74,
  },
  {
    id: "j3",
    title: "Product Manager, Platform",
    posted: "2 days ago",
    postedSort: 2,
    applicants: 21,
    inReview: 3,
    responseScore: 91,
  },
  {
    id: "j4",
    title: "Design Systems Engineer",
    posted: "3 weeks ago",
    postedSort: 21,
    applicants: 19,
    inReview: 0,
    responseScore: 62,
  },
  {
    id: "j5",
    title: "Data Analyst",
    posted: "5 days ago",
    postedSort: 5,
    applicants: 12,
    inReview: 2,
    responseScore: 80,
  },
];

export type ActivityKind =
  | "application"
  | "stage"
  | "message"
  | "interview";

export interface ActivityEvent {
  id: string;
  kind: ActivityKind;
  /** Candidate name — drives the avatar; absent for system events. */
  who?: string;
  title: string;
  time: string;
}

export const activity: ActivityEvent[] = [
  {
    id: "a1",
    kind: "application",
    who: "Maya Chen",
    title: "Applied to Senior Product Designer.",
    time: "12 min ago",
  },
  {
    id: "a2",
    kind: "stage",
    who: "Daniel Rivas",
    title: "Moved to Interview for Staff Software Engineer.",
    time: "1 hr ago",
  },
  {
    id: "a3",
    kind: "message",
    who: "Priya Nair",
    title: "Replied about the Product Manager role.",
    time: "3 hrs ago",
  },
  {
    id: "a4",
    kind: "interview",
    title: "Interview scheduled with Leah Gold for tomorrow, 2:00 PM.",
    time: "5 hrs ago",
  },
  {
    id: "a5",
    kind: "application",
    who: "Tom Becker",
    title: "Applied to Data Analyst.",
    time: "Yesterday",
  },
];

export interface KarmaFactor {
  label: string;
  value: number;
}

export const karma = {
  overall: 82,
  factors: [
    { label: "Response time", value: 88 },
    { label: "Process completion", value: 79 },
    { label: "Ghosting rate", value: 91 },
  ] satisfies KarmaFactor[],
  suggestions: [
    "5 candidates have been in Reviewing for over 7 days. Move them forward to maintain your score.",
    "Two interviews from last week have no follow-up logged. Close the loop to improve process completion.",
  ],
};
