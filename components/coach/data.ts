/**
 * Mock data for the AI Career Coach (Module 10). Static and deterministic so the
 * page renders identically on the server and client (no hydration drift). Real
 * data and live AI responses would arrive from the API in a later phase.
 */

export type CoachTab =
  | "chat"
  | "mock-interview"
  | "resume-review"
  | "salary-prep"
  | "skills-gap"
  | "history";

export const coachTabs: { value: CoachTab; label: string }[] = [
  { value: "chat", label: "Chat" },
  { value: "mock-interview", label: "Mock interview" },
  { value: "resume-review", label: "Resume review" },
  { value: "salary-prep", label: "Salary prep" },
  { value: "skills-gap", label: "Skills gap" },
  { value: "history", label: "History" },
];

/* ----------------------------------------------------------------------------
 * Chat
 * ------------------------------------------------------------------------- */

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  title: string;
  preview: string;
  date: string;
  messages: ChatMessage[];
}

export const conversations: Conversation[] = [
  {
    id: "c1",
    title: "Interview prep — Northwind",
    preview: "Walk me through how to answer the leadership question…",
    date: "Today",
    messages: [
      {
        id: "m1",
        role: "user",
        text: "I have an interview at Northwind tomorrow for a Senior Product Designer role. How should I answer questions about leading without authority?",
        time: "9:14 AM",
      },
      {
        id: "m2",
        role: "assistant",
        text: "Lead with a concrete situation, not a definition. Pick one project where you moved a decision forward without being anyone's manager. Name the disagreement, what you did to align people, and the measurable outcome. For a design role, Northwind will want to hear that you used research or a prototype to settle the debate rather than seniority. Keep it to about ninety seconds and end on the result.",
        time: "9:14 AM",
      },
      {
        id: "m3",
        role: "user",
        text: "Good. What if they ask about a time I failed?",
        time: "9:16 AM",
      },
      {
        id: "m4",
        role: "assistant",
        text: "Choose a real failure with a clear lesson you have since applied. Spend most of the answer on what you changed, not on the failure itself. Avoid disguised humble-brags like \"I worked too hard\" — interviewers see through those and it costs you credibility.",
        time: "9:16 AM",
      },
    ],
  },
  {
    id: "c2",
    title: "Should I negotiate this offer?",
    preview: "The base is fair but the equity seems light compared to…",
    date: "Yesterday",
    messages: [
      {
        id: "m1",
        role: "user",
        text: "I got an offer with a fair base but light equity. Is it worth negotiating?",
        time: "4:02 PM",
      },
      {
        id: "m2",
        role: "assistant",
        text: "Almost always yes, if you do it once and professionally. Anchor on the dimension you value most — here that is equity. Ask for a specific number with a short reason tied to your market value, then stop talking. Most employers expect one counter and have room built in for it.",
        time: "4:02 PM",
      },
    ],
  },
  {
    id: "c3",
    title: "Career change into product",
    preview: "I've spent six years in marketing and want to move…",
    date: "Mar 18",
    messages: [
      {
        id: "m1",
        role: "user",
        text: "I've spent six years in marketing and want to move into product management. Where do I start?",
        time: "11:30 AM",
      },
      {
        id: "m2",
        role: "assistant",
        text: "Your marketing background is an asset — you already understand customers and positioning. Start by reframing your existing work in product terms: the launches you ran, the metrics you moved, the cross-functional calls you made. Then close the obvious gaps, which are usually working with engineering and reading product analytics. Look for an internal move first; it is the fastest credible path.",
        time: "11:31 AM",
      },
    ],
  },
];

export const promptStarters = [
  "Review my profile",
  "Help me prep for an interview tomorrow",
  "Should I negotiate this offer?",
];

/** Canned assistant reply used when the user sends a new message (mock). */
export const cannedReply =
  "Here is how I would approach that. Start by getting specific about the outcome you want, then work backwards to the two or three concrete steps that move you there. Tell me a bit more about your situation and I can tailor this — the role you are targeting, your timeline, and what is making the decision hard.";

/* ----------------------------------------------------------------------------
 * Mock interview
 * ------------------------------------------------------------------------- */

export const interviewRoles = [
  "Software Engineer",
  "Product Manager",
  "Product Designer",
  "Data Analyst",
  "Marketing Manager",
];

export const interviewStyles = [
  "Behavioral",
  "Technical screen",
  "System design",
];

export const interviewDurations = [15, 30, 45];

export const mockQuestions: string[] = [
  "Tell me about a time you had to influence a decision without formal authority. What did you do, and what was the result?",
  "Describe a project that did not go as planned. What would you do differently?",
  "How do you decide what to work on when everything feels urgent?",
  "Walk me through how you handle disagreement with a senior stakeholder.",
  "What is a piece of feedback that changed how you work?",
];

export interface InterviewSubScore {
  label: string;
  value: number;
}

export interface QuestionFeedback {
  question: string;
  rating: "Strong" | "Solid" | "Needs work";
  note: string;
}

export const mockReport = {
  overall: 78,
  subScores: [
    { label: "Content", value: 82 },
    { label: "Clarity", value: 74 },
    { label: "Confidence", value: 79 },
  ] satisfies InterviewSubScore[],
  feedback: [
    {
      question: mockQuestions[0],
      rating: "Strong",
      note: "Clear situation and a measurable result. Tighten the setup so you reach the outcome sooner.",
    },
    {
      question: mockQuestions[1],
      rating: "Needs work",
      note: "You spent too long on what went wrong. Move faster to the lesson and how you applied it later.",
    },
    {
      question: mockQuestions[2],
      rating: "Solid",
      note: "Good framework. Add one concrete example so it does not sound theoretical.",
    },
  ] satisfies QuestionFeedback[],
};

/* ----------------------------------------------------------------------------
 * Resume review
 * ------------------------------------------------------------------------- */

export type SuggestionCategory =
  | "Clarity"
  | "Impact"
  | "Length"
  | "Keywords"
  | "ATS";

export interface ResumeSuggestion {
  id: string;
  category: SuggestionCategory;
  text: string;
}

export const resumeReview = {
  atsScore: 84,
  summary:
    "A strong resume that parses cleanly. The biggest wins are quantifying impact and aligning keywords with the roles you are targeting.",
  suggestions: [
    {
      id: "s1",
      category: "Impact",
      text: "Lead three of your bullets with a metric. \"Redesigned onboarding\" becomes \"Redesigned onboarding, lifting activation 18%.\"",
    },
    {
      id: "s2",
      category: "Keywords",
      text: "Add \"design systems\" and \"accessibility\" to your summary — both appear in most roles you have saved but are missing up top.",
    },
    {
      id: "s3",
      category: "Length",
      text: "Your 2017 role runs six bullets. Trim to the three that show scope; recruiters skim older roles.",
    },
    {
      id: "s4",
      category: "Clarity",
      text: "Replace \"responsible for\" with an action verb in four places. It reads as a job description rather than your contribution.",
    },
    {
      id: "s5",
      category: "ATS",
      text: "Move your skills into a plain text list. The two-column layout can confuse older applicant tracking systems.",
    },
  ] satisfies ResumeSuggestion[],
};

export const resumePreview = {
  name: "Alex Morgan",
  headline: "Senior Product Designer",
  contact: "alex.morgan@example.com · San Francisco, CA",
  sections: [
    {
      heading: "Summary",
      body: "Product designer with eight years shaping complex B2B tools. I lead design systems work and partner closely with engineering to ship accessible, well-tested interfaces.",
    },
    {
      heading: "Experience",
      items: [
        {
          title: "Senior Product Designer — Cartograph",
          meta: "2021 – Present",
          bullets: [
            "Built the company design system, adopted across four product teams.",
            "Redesigned onboarding, lifting activation 18% in two quarters.",
            "Mentored three designers and ran the weekly critique.",
          ],
        },
        {
          title: "Product Designer — Meridian Labs",
          meta: "2017 – 2021",
          bullets: [
            "Owned the analytics dashboard from research through launch.",
            "Introduced usability testing as a standing practice.",
          ],
        },
      ],
    },
    {
      heading: "Skills",
      body: "Design systems · Prototyping · Research · Figma · Accessibility · UX writing",
    },
  ],
};

/* ----------------------------------------------------------------------------
 * Salary prep
 * ------------------------------------------------------------------------- */

export interface SalaryPercentile {
  label: string;
  value: number;
}

export const salaryReport = {
  median: 168000,
  percentiles: [
    { label: "25th", value: 148000 },
    { label: "50th", value: 168000 },
    { label: "75th", value: 192000 },
    { label: "90th", value: 215000 },
  ] satisfies SalaryPercentile[],
  script: [
    "Anchor on the 75th percentile and explain it with your design-systems scope and measurable activation work.",
    "Ask for a specific number, then stop talking — the first person to fill the silence usually concedes.",
    "If base is fixed, pivot to equity, sign-on, or a six-month review with a defined raise.",
  ],
};

/* ----------------------------------------------------------------------------
 * Skills gap
 * ------------------------------------------------------------------------- */

export const skillsGap = {
  have: [
    "Design systems",
    "Prototyping",
    "Figma",
    "Research",
    "UX writing",
    "Accessibility",
  ],
  required: [
    "Design systems",
    "Prototyping",
    "Figma",
    "Design tokens",
    "Front-end basics",
    "Data-informed design",
  ],
  learningPath: [
    {
      id: "l1",
      title: "Design Tokens in Practice",
      provider: "TalentBridge Learning",
      duration: "3 hrs",
    },
    {
      id: "l2",
      title: "HTML & CSS for Designers",
      provider: "Frontend School",
      duration: "6 hrs",
    },
    {
      id: "l3",
      title: "Reading Product Analytics",
      provider: "Mode",
      duration: "2 hrs",
    },
  ],
};

/* ----------------------------------------------------------------------------
 * History
 * ------------------------------------------------------------------------- */

export type SessionType =
  | "Chat"
  | "Mock interview"
  | "Resume review"
  | "Salary prep"
  | "Skills gap";

export interface CoachSession {
  id: string;
  type: SessionType;
  summary: string;
  date: string;
}

export const sessionHistory: CoachSession[] = [
  {
    id: "h1",
    type: "Chat",
    summary: "Interview prep for the Northwind Senior Product Designer role.",
    date: "Today, 9:14 AM",
  },
  {
    id: "h2",
    type: "Mock interview",
    summary: "Behavioral, 30 min. Scored 78 / 100.",
    date: "Yesterday, 6:40 PM",
  },
  {
    id: "h3",
    type: "Salary prep",
    summary: "Senior Product Designer, San Francisco. Median $168k.",
    date: "Mar 18, 2:05 PM",
  },
  {
    id: "h4",
    type: "Resume review",
    summary: "ATS score 84. Five suggestions, two applied.",
    date: "Mar 15, 10:22 AM",
  },
  {
    id: "h5",
    type: "Skills gap",
    summary: "Target role: Senior Product Designer. Three gaps identified.",
    date: "Mar 12, 8:50 AM",
  },
];
