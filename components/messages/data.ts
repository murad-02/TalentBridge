/**
 * Mock data for the Messaging Center (Module 15). Static and deterministic so
 * server and client render identically. The job seeker is the current user, so
 * the context panel shows the job posting behind each conversation.
 */

export type MessageFrom = "me" | "them" | "system";

export interface Message {
  id: string;
  from: MessageFrom;
  text: string;
  time: string;
  /** Day bucket used to render date dividers ("Today", "Yesterday", "Mar 15"). */
  day: string;
}

export interface JobContext {
  title: string;
  company: string;
  salary: string;
  location: string;
}

export interface Conversation {
  id: string;
  name: string;
  /** Company + role, shown on the second line of the list item. */
  role: string;
  /** Short context chip, e.g. "Re: Senior PM role at Acme". */
  context: string;
  timestamp: string;
  preview: string;
  unread: boolean;
  starred: boolean;
  archived: boolean;
  job: JobContext;
  quickReplies: string[];
  messages: Message[];
}

export const conversations: Conversation[] = [
  {
    id: "conv-1",
    name: "Sara Okafor",
    role: "Recruiter · Northwind Labs",
    context: "Re: Senior Product Designer at Northwind Labs",
    timestamp: "9:41 AM",
    preview: "Are you free for a short intro call this week?",
    unread: true,
    starred: true,
    archived: false,
    job: {
      title: "Senior Product Designer",
      company: "Northwind Labs",
      salary: "$165k – $195k",
      location: "Hybrid · San Francisco, CA",
    },
    quickReplies: [
      "Thursday afternoon works for me.",
      "Could we do early next week?",
      "Yes — what times work on your end?",
    ],
    messages: [
      {
        id: "m1",
        from: "them",
        text: "Hi Alex — thanks for applying to the Senior Product Designer role. Your work on design systems stood out.",
        time: "9:30 AM",
        day: "Today",
      },
      {
        id: "m2",
        from: "system",
        text: "Sara moved your application to Reviewing.",
        time: "9:31 AM",
        day: "Today",
      },
      {
        id: "m3",
        from: "them",
        text: "Are you free for a short intro call this week?",
        time: "9:41 AM",
        day: "Today",
      },
    ],
  },
  {
    id: "conv-2",
    name: "Marcus Lee",
    role: "Hiring Manager · Cartograph",
    context: "Re: Design Systems Lead at Cartograph",
    timestamp: "Yesterday",
    preview: "Looking forward to the portfolio walkthrough.",
    unread: false,
    starred: false,
    archived: false,
    job: {
      title: "Design Systems Lead",
      company: "Cartograph",
      salary: "$150k – $180k",
      location: "Remote",
    },
    quickReplies: [
      "Thanks, see you then.",
      "Can you share the agenda?",
      "I'll send a few examples beforehand.",
    ],
    messages: [
      {
        id: "m1",
        from: "them",
        text: "Great talking today. We'd like to set up a portfolio walkthrough next week.",
        time: "3:02 PM",
        day: "Yesterday",
      },
      {
        id: "m2",
        from: "me",
        text: "Sounds good. Tuesday or Wednesday both work for me.",
        time: "3:20 PM",
        day: "Yesterday",
      },
      {
        id: "m3",
        from: "them",
        text: "Looking forward to the portfolio walkthrough.",
        time: "3:25 PM",
        day: "Yesterday",
      },
    ],
  },
  {
    id: "conv-3",
    name: "Priya Nair",
    role: "Recruiter · Beacon",
    context: "Re: Staff UX Designer at Beacon",
    timestamp: "Mar 15",
    preview: "We've received your application and will be in touch.",
    unread: false,
    starred: false,
    archived: true,
    job: {
      title: "Staff UX Designer",
      company: "Beacon",
      salary: "$145k – $175k",
      location: "Remote",
    },
    quickReplies: ["Thank you!", "Looking forward to hearing back."],
    messages: [
      {
        id: "m1",
        from: "them",
        text: "We've received your application and will be in touch once the team has reviewed it.",
        time: "11:00 AM",
        day: "Mar 15",
      },
      {
        id: "m2",
        from: "me",
        text: "Thanks for the update — looking forward to it.",
        time: "11:12 AM",
        day: "Mar 15",
      },
    ],
  },
];

/** Canned reply used when the user sends a message (mock). */
export const cannedReply =
  "Great — I'll send over a couple of options and confirm shortly.";
