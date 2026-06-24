/**
 * Static data + helpers for the AI-assisted job posting flow (Module 13).
 */

export const commonTitles = [
  "Senior Product Designer",
  "Product Designer",
  "Staff Software Engineer",
  "Senior Software Engineer",
  "Software Engineer",
  "Product Manager",
  "Senior Product Manager",
  "Data Analyst",
  "Data Scientist",
  "Engineering Manager",
  "UX Researcher",
  "Marketing Manager",
];

export const departments = [
  "Engineering",
  "Design",
  "Product",
  "Data",
  "Marketing",
  "Sales",
  "Operations",
  "People",
];

export const roleTypes = [
  "Full-time",
  "Contract",
  "Part-time",
  "Freelance",
  "Internship",
];

export const remoteOptions = ["No", "Hybrid", "Fully remote"];

export const currencies = ["USD", "EUR", "GBP", "CAD", "BDT"];

export const benefitOptions = [
  "Health",
  "Dental",
  "Vision",
  "Retirement",
  "Remote stipend",
  "Learning budget",
  "Equity",
  "Paid parental leave",
  "Unlimited PTO",
];

/* ------------------------------------------------------------------ */
/* Inclusivity check                                                   */
/* ------------------------------------------------------------------ */

export type InclusivityCategory = "Gendered" | "Jargon" | "Aggressive";

export interface FlaggedTerm {
  term: string;
  suggestion: string;
  category: InclusivityCategory;
}

/** Whole-word, case-insensitive flags with a recommended replacement. */
const flaggedTerms: FlaggedTerm[] = [
  { term: "rockstar", suggestion: "skilled engineer", category: "Jargon" },
  { term: "ninja", suggestion: "expert", category: "Jargon" },
  { term: "guru", suggestion: "specialist", category: "Jargon" },
  { term: "superstar", suggestion: "high performer", category: "Jargon" },
  { term: "wizard", suggestion: "specialist", category: "Jargon" },
  { term: "aggressive", suggestion: "proactive", category: "Aggressive" },
  { term: "dominate", suggestion: "lead", category: "Aggressive" },
  { term: "crush", suggestion: "exceed", category: "Aggressive" },
  { term: "manpower", suggestion: "workforce", category: "Gendered" },
  { term: "chairman", suggestion: "chairperson", category: "Gendered" },
  { term: "salesman", suggestion: "salesperson", category: "Gendered" },
  { term: "he/she", suggestion: "they", category: "Gendered" },
];

export interface InclusivityIssue extends FlaggedTerm {
  /** How many times it appears. */
  count: number;
}

/** Build a word-boundary regex for a term (terms may contain "/"). */
export function termRegex(term: string): RegExp {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "gi");
}

export function scanInclusivity(text: string): InclusivityIssue[] {
  const issues: InclusivityIssue[] = [];
  for (const flag of flaggedTerms) {
    const matches = text.match(termRegex(flag.term));
    if (matches && matches.length > 0) {
      issues.push({ ...flag, count: matches.length });
    }
  }
  return issues;
}

/* ------------------------------------------------------------------ */
/* AI draft generation                                                 */
/* ------------------------------------------------------------------ */

export interface GenerateInputs {
  highlights: string;
  mustHaves: string;
  niceToHaves: string;
}

export type DraftOp =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul"; items: string[] };

function splitList(value: string): string[] {
  return value
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Build a structured draft from the role title and the prompt inputs. */
export function buildDraftOps(
  title: string,
  inputs: GenerateInputs,
): DraftOp[] {
  const role = title.trim() || "this role";
  const highlights = splitList(inputs.highlights);
  const mustHaves = splitList(inputs.mustHaves);
  const niceToHaves = splitList(inputs.niceToHaves);

  const ops: DraftOp[] = [
    {
      type: "h2",
      text: `About the role`,
    },
    {
      type: "p",
      text: `We're hiring a ${role} to join our team. You'll work closely with a small, focused group of people who care about doing the work well and treating candidates and colleagues with respect.`,
    },
    { type: "h3", text: "What you'll do" },
    {
      type: "ul",
      items:
        highlights.length > 0
          ? highlights
          : [
              "Own meaningful work from start to finish.",
              "Partner with colleagues across the team.",
              "Help shape how we do things, not just what we ship.",
            ],
    },
    { type: "h3", text: "What we're looking for" },
    {
      type: "ul",
      items:
        mustHaves.length > 0
          ? mustHaves
          : ["Relevant hands-on experience.", "Clear communication."],
    },
  ];

  if (niceToHaves.length > 0) {
    ops.push({ type: "h3", text: "Nice to have" });
    ops.push({ type: "ul", items: niceToHaves });
  }

  return ops;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Total character count across a draft — used to drive the stream. */
export function draftLength(ops: DraftOp[]): number {
  return ops.reduce((sum, op) => {
    if (op.type === "ul") return sum + op.items.join("").length;
    return sum + op.text.length;
  }, 0);
}

/** Render the draft to HTML, revealing only the first `limit` characters. */
export function draftToHtml(ops: DraftOp[], limit: number): string {
  let remaining = limit;
  let html = "";

  for (const op of ops) {
    if (remaining <= 0) break;

    if (op.type === "ul") {
      let items = "";
      for (const item of op.items) {
        if (remaining <= 0) break;
        const shown = item.slice(0, remaining);
        remaining -= shown.length;
        if (shown.length > 0) items += `<li>${escapeHtml(shown)}</li>`;
      }
      if (items) html += `<ul>${items}</ul>`;
    } else {
      const shown = op.text.slice(0, remaining);
      remaining -= shown.length;
      if (shown.length > 0) html += `<${op.type}>${escapeHtml(shown)}</${op.type}>`;
    }
  }

  return html;
}
