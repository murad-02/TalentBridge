/**
 * Mock data for Skill Assessments & Badges (Module 11). Static and deterministic
 * so server and client render identically. Real assessments would be served from
 * the API and graded server-side in a later phase.
 */

export type Category = "Technical" | "Business" | "Creative" | "Languages";
export type Difficulty = "Easy" | "Medium" | "Hard";

/** A card is in exactly one of these states. */
export type AssessmentStatus = "not-started" | "in-progress" | "completed";

export interface SingleQuestion {
  id: string;
  type: "single";
  prompt: string;
  options: string[];
  correct: number;
}

export interface MultiQuestion {
  id: string;
  type: "multi";
  prompt: string;
  options: string[];
  correct: number[];
}

export interface CodeQuestion {
  id: string;
  type: "code";
  prompt: string;
  language: string;
  starter: string;
}

export type Question = SingleQuestion | MultiQuestion | CodeQuestion;

export interface Assessment {
  slug: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  minutes: number;
  status: AssessmentStatus;
  /** Pass threshold (percentage). */
  passScore: number;
  /** Present for completed assessments. */
  score?: number;
  passed?: boolean;
  /** Present for in-progress assessments — fraction 0–1 for the strip. */
  progress?: number;
  questions: Question[];
  strengths: string[];
  improvements: string[];
}

/* Shared generic non-technical question bank, reused by a few assessments to
 * keep the mock data compact while still making every card takeable. */
function genericQuestions(prefix: string): Question[] {
  return [
    {
      id: `${prefix}-q1`,
      type: "single",
      prompt:
        "Which of these is the best first step when you are unsure how to prioritise?",
      options: [
        "Start with whatever is loudest",
        "Clarify the outcome you are trying to reach",
        "Do the easiest task first",
        "Wait for someone to decide",
      ],
      correct: 1,
    },
    {
      id: `${prefix}-q2`,
      type: "multi",
      prompt: "Select the qualities of a clear, well-scoped task. (Choose all that apply.)",
      options: [
        "A defined outcome",
        "An owner",
        "An unlimited timeline",
        "A way to tell when it is done",
      ],
      correct: [0, 1, 3],
    },
    {
      id: `${prefix}-q3`,
      type: "single",
      prompt: "What is the strongest way to support a recommendation?",
      options: [
        "Personal preference",
        "Evidence tied to the goal",
        "Seniority",
        "How long it took to build",
      ],
      correct: 1,
    },
    {
      id: `${prefix}-q4`,
      type: "single",
      prompt: "When you disagree with a stakeholder, you should first:",
      options: [
        "Escalate immediately",
        "Understand their underlying concern",
        "Drop your position",
        "Send a long email",
      ],
      correct: 1,
    },
  ];
}

export const assessments: Assessment[] = [
  {
    slug: "javascript-fundamentals",
    title: "JavaScript Fundamentals",
    category: "Technical",
    difficulty: "Medium",
    minutes: 12,
    status: "not-started",
    passScore: 70,
    questions: [
      {
        id: "js-q1",
        type: "single",
        prompt: "What does `typeof null` evaluate to in JavaScript?",
        options: ["\"null\"", "\"object\"", "\"undefined\"", "\"boolean\""],
        correct: 1,
      },
      {
        id: "js-q2",
        type: "multi",
        prompt: "Which of these create a new array without mutating the original? (Choose all that apply.)",
        options: ["map", "push", "filter", "splice"],
        correct: [0, 2],
      },
      {
        id: "js-q3",
        type: "code",
        prompt:
          "Implement a function `sum` that returns the total of an array of numbers.",
        language: "javascript",
        starter:
          "function sum(numbers) {\n  // your code here\n  return 0;\n}\n",
      },
      {
        id: "js-q4",
        type: "single",
        prompt: "Which keyword declares a block-scoped variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        correct: 2,
      },
    ],
    strengths: [
      "Solid grasp of array methods and immutability.",
      "Correctly distinguished block scope from function scope.",
    ],
    improvements: [
      "Review the historical quirks of `typeof` for primitives.",
      "Practise writing pure functions without side effects.",
    ],
  },
  {
    slug: "react-patterns",
    title: "React Patterns",
    category: "Technical",
    difficulty: "Hard",
    minutes: 18,
    status: "in-progress",
    progress: 0.45,
    passScore: 75,
    questions: [
      {
        id: "rx-q1",
        type: "single",
        prompt: "Which hook should you use to memoise an expensive computed value?",
        options: ["useEffect", "useMemo", "useRef", "useState"],
        correct: 1,
      },
      {
        id: "rx-q2",
        type: "multi",
        prompt: "Which are valid reasons to lift state up? (Choose all that apply.)",
        options: [
          "Two siblings need the same data",
          "To avoid prop drilling entirely",
          "A parent needs to coordinate children",
          "To make every component stateless",
        ],
        correct: [0, 2],
      },
      {
        id: "rx-q3",
        type: "code",
        prompt:
          "Write a custom hook `useToggle` returning a boolean and a function to flip it.",
        language: "javascript",
        starter:
          "function useToggle(initial = false) {\n  // your code here\n}\n",
      },
      {
        id: "rx-q4",
        type: "single",
        prompt: "What is the key prop used for in a list?",
        options: [
          "Styling list items",
          "Helping React identify which items changed",
          "Sorting the list",
          "Accessibility labels",
        ],
        correct: 1,
      },
    ],
    strengths: [
      "Strong understanding of memoisation and reconciliation.",
      "Good instincts for where state should live.",
    ],
    improvements: [
      "Tighten your custom hook return shape — prefer a stable tuple.",
      "Review when lifting state adds unnecessary coupling.",
    ],
  },
  {
    slug: "product-sense",
    title: "Product Sense",
    category: "Business",
    difficulty: "Medium",
    minutes: 15,
    status: "not-started",
    passScore: 70,
    questions: genericQuestions("ps"),
    strengths: [
      "Clear prioritisation framework.",
      "Grounded recommendations in user outcomes.",
    ],
    improvements: [
      "Quantify trade-offs more explicitly.",
      "Tie metrics back to the business goal sooner.",
    ],
  },
  {
    slug: "sql-data-analysis",
    title: "SQL & Data Analysis",
    category: "Technical",
    difficulty: "Medium",
    minutes: 14,
    status: "completed",
    passScore: 70,
    score: 92,
    passed: true,
    questions: genericQuestions("sql"),
    strengths: [
      "Excellent command of joins and aggregation.",
      "Read query plans accurately.",
    ],
    improvements: ["Review window functions for ranking problems."],
  },
  {
    slug: "business-writing",
    title: "Business Writing",
    category: "Business",
    difficulty: "Easy",
    minutes: 10,
    status: "completed",
    passScore: 70,
    score: 64,
    passed: false,
    questions: genericQuestions("bw"),
    strengths: ["Clear sentence structure."],
    improvements: [
      "Lead with the conclusion, then the supporting detail.",
      "Cut filler phrases — aim for one idea per sentence.",
      "Define the ask explicitly at the top.",
    ],
  },
  {
    slug: "ux-research-methods",
    title: "UX Research Methods",
    category: "Creative",
    difficulty: "Medium",
    minutes: 16,
    status: "not-started",
    passScore: 70,
    questions: genericQuestions("ux"),
    strengths: [
      "Matched methods to the research question well.",
      "Understood the limits of qualitative findings.",
    ],
    improvements: ["Plan for participant recruitment earlier in the process."],
  },
  {
    slug: "spanish-professional",
    title: "Spanish — Professional",
    category: "Languages",
    difficulty: "Medium",
    minutes: 20,
    status: "not-started",
    passScore: 70,
    questions: genericQuestions("es"),
    strengths: ["Strong reading comprehension."],
    improvements: ["Practise formal written correspondence."],
  },
];

export const categories: ("All" | Category)[] = [
  "All",
  "Technical",
  "Business",
  "Creative",
  "Languages",
];

export function getAssessment(slug: string): Assessment | undefined {
  return assessments.find((a) => a.slug === slug);
}
