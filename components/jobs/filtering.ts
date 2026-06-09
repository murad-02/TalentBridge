import {
  jobs,
  POSTED_OPTIONS,
  SALARY_MIN,
  SALARY_MAX,
  MATCH_MIN,
  CURRENCY_SYMBOL,
  type Job,
  type WorkType,
  type ExperienceLevel,
  type PostedKey,
  type Currency,
} from "./data";

export interface Filters {
  query: string;
  location: string;
  remoteOnly: boolean;
  workTypes: WorkType[];
  experience: ExperienceLevel[];
  salary: [number, number];
  currency: Currency;
  postedWithin: PostedKey;
  skills: string[];
  minMatch: number;
}

export const defaultFilters: Filters = {
  query: "",
  location: "",
  remoteOnly: false,
  workTypes: [],
  experience: [],
  salary: [SALARY_MIN, SALARY_MAX],
  currency: "USD",
  postedWithin: "anytime",
  skills: [],
  minMatch: MATCH_MIN,
};

export type SortKey = "best" | "newest" | "salary" | "applied";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "best", label: "Best match" },
  { value: "newest", label: "Newest" },
  { value: "salary", label: "Highest salary" },
  { value: "applied", label: "Most applied" },
];

function postedMaxDays(key: PostedKey): number {
  return POSTED_OPTIONS.find((o) => o.value === key)?.maxDays ?? Infinity;
}

export function filterJobs(filters: Filters): Job[] {
  const q = filters.query.trim().toLowerCase();
  const loc = filters.location.trim().toLowerCase();
  const maxDays = postedMaxDays(filters.postedWithin);
  const [salaryLo, salaryHi] = filters.salary;

  return jobs.filter((job) => {
    if (q) {
      const haystack = [job.role, job.company, ...job.skills]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filters.remoteOnly && !job.remote) return false;
    if (loc) {
      const matchesLoc =
        job.location.toLowerCase().includes(loc) ||
        (job.remote && "remote".includes(loc));
      if (!matchesLoc) return false;
    }
    if (filters.workTypes.length && !filters.workTypes.includes(job.workType))
      return false;
    if (filters.experience.length && !filters.experience.includes(job.experience))
      return false;
    // Salary overlap between the job band and the selected range.
    if (job.salaryMax < salaryLo || job.salaryMin > salaryHi) return false;
    if (job.postedDaysAgo > maxDays) return false;
    if (
      filters.skills.length &&
      !filters.skills.some((s) => job.skills.includes(s))
    )
      return false;
    if (job.score < filters.minMatch) return false;
    return true;
  });
}

export function sortJobs(list: Job[], sort: SortKey): Job[] {
  const copy = [...list];
  switch (sort) {
    case "newest":
      return copy.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    case "salary":
      return copy.sort((a, b) => b.salaryMax - a.salaryMax);
    case "applied":
      return copy.sort((a, b) => b.applicants - a.applicants);
    case "best":
    default:
      return copy.sort((a, b) => b.score - a.score);
  }
}

/* ------------------------------------------------------------------ */
/* Active filter tokens — removable chips above the results.          */
/* ------------------------------------------------------------------ */

export interface FilterToken {
  key: string;
  label: string;
  /** Returns the filters with just this token cleared. */
  remove: (f: Filters) => Filters;
}

export function activeFilterTokens(f: Filters): FilterToken[] {
  const tokens: FilterToken[] = [];

  if (f.query.trim()) {
    tokens.push({
      key: "query",
      label: `“${f.query.trim()}”`,
      remove: (cur) => ({ ...cur, query: "" }),
    });
  }
  if (f.remoteOnly) {
    tokens.push({
      key: "remote",
      label: "Remote only",
      remove: (cur) => ({ ...cur, remoteOnly: false }),
    });
  }
  if (f.location.trim()) {
    tokens.push({
      key: "location",
      label: f.location.trim(),
      remove: (cur) => ({ ...cur, location: "" }),
    });
  }
  for (const wt of f.workTypes) {
    tokens.push({
      key: `wt:${wt}`,
      label: wt,
      remove: (cur) => ({
        ...cur,
        workTypes: cur.workTypes.filter((x) => x !== wt),
      }),
    });
  }
  for (const ex of f.experience) {
    tokens.push({
      key: `ex:${ex}`,
      label: ex,
      remove: (cur) => ({
        ...cur,
        experience: cur.experience.filter((x) => x !== ex),
      }),
    });
  }
  if (f.salary[0] !== SALARY_MIN || f.salary[1] !== SALARY_MAX) {
    const sym = CURRENCY_SYMBOL[f.currency];
    tokens.push({
      key: "salary",
      label: `${sym}${f.salary[0]}k – ${sym}${f.salary[1]}k`,
      remove: (cur) => ({ ...cur, salary: [SALARY_MIN, SALARY_MAX] }),
    });
  }
  if (f.postedWithin !== "anytime") {
    const label =
      POSTED_OPTIONS.find((o) => o.value === f.postedWithin)?.label ?? "";
    tokens.push({
      key: "posted",
      label,
      remove: (cur) => ({ ...cur, postedWithin: "anytime" }),
    });
  }
  for (const skill of f.skills) {
    tokens.push({
      key: `skill:${skill}`,
      label: skill,
      remove: (cur) => ({
        ...cur,
        skills: cur.skills.filter((x) => x !== skill),
      }),
    });
  }
  if (f.minMatch > MATCH_MIN) {
    tokens.push({
      key: "match",
      label: `Match ≥ ${f.minMatch}%`,
      remove: (cur) => ({ ...cur, minMatch: MATCH_MIN }),
    });
  }

  return tokens;
}
