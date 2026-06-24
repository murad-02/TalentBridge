"use client";

import * as React from "react";
import { Search, EyeOff } from "lucide-react";
import { Input, Slider, Switch } from "@/components/ui";
import { FilterSection } from "@/components/jobs/filter-section";
import { ChipMultiSelect } from "@/components/jobs/chip-multi-select";
import {
  SKILL_OPTIONS,
  EXPERIENCE_LEVELS,
  AVAILABILITY_OPTIONS,
  WORK_STYLES,
  LANGUAGE_OPTIONS,
  VERIFIED_BADGES,
  type Availability,
  type ExperienceLevel,
  type WorkStyle,
} from "./data";

export interface CandidateFilters {
  query: string;
  skills: string[];
  experience: ExperienceLevel[];
  location: string;
  salary: [number, number];
  availability: Availability[];
  badges: string[];
  languages: string[];
  workStyles: WorkStyle[];
}

export const SALARY_MIN = 80000;
export const SALARY_MAX = 250000;

export const defaultCandidateFilters: CandidateFilters = {
  query: "",
  skills: [],
  experience: [],
  location: "",
  salary: [SALARY_MIN, SALARY_MAX],
  availability: [],
  badges: [],
  languages: [],
  workStyles: [],
};

const usdShort = (n: number) => `$${Math.round(n / 1000)}k`;

export function CandidateFilterPanel({
  filters,
  onChange,
  blind,
  onBlindChange,
}: {
  filters: CandidateFilters;
  onChange: (patch: Partial<CandidateFilters>) => void;
  blind: boolean;
  onBlindChange: (v: boolean) => void;
}) {
  return (
    <div>
      {/* Blind screening toggle */}
      <div className="mb-4 rounded-lg border border-border bg-surface p-3">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm font-medium text-ink">
            <EyeOff strokeWidth={1.75} className="size-4 text-muted" aria-hidden />
            Blind screening
          </span>
          <Switch
            checked={blind}
            onCheckedChange={onBlindChange}
            aria-label="Blind screening"
            data-testid="candidates-blind-toggle"
          />
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Reduces bias in initial review by hiding name, photo, and university.
          Identity is revealed when you progress a candidate to interview.
        </p>
      </div>

      <div className="relative">
        <Search
          strokeWidth={1.75}
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-2"
          aria-hidden
        />
        <Input
          value={filters.query}
          onChange={(e) => onChange({ query: e.target.value })}
          placeholder="Search by keyword"
          aria-label="Search candidates by keyword"
          className="pl-9"
        />
      </div>

      <FilterSection title="Skills">
        <ChipMultiSelect
          label="Skills"
          options={SKILL_OPTIONS}
          value={filters.skills}
          onChange={(v) => onChange({ skills: v })}
        />
      </FilterSection>

      <FilterSection title="Experience level">
        <ChipMultiSelect<ExperienceLevel>
          label="Experience level"
          options={EXPERIENCE_LEVELS}
          value={filters.experience}
          onChange={(v) => onChange({ experience: v })}
        />
      </FilterSection>

      <FilterSection title="Location">
        <Input
          value={filters.location}
          onChange={(e) => onChange({ location: e.target.value })}
          placeholder="City or region"
          aria-label="Location"
        />
      </FilterSection>

      <FilterSection title="Salary expectation">
        <div className="space-y-3">
          <p className="text-sm font-medium text-ink">
            {usdShort(filters.salary[0])} – {usdShort(filters.salary[1])}
          </p>
          <Slider
            value={filters.salary}
            min={SALARY_MIN}
            max={SALARY_MAX}
            step={5000}
            onValueChange={(v) => onChange({ salary: [v[0], v[1]] })}
            aria-label="Salary expectation range"
            className="py-1"
          />
        </div>
      </FilterSection>

      <FilterSection title="Availability">
        <ChipMultiSelect<Availability>
          label="Availability"
          options={AVAILABILITY_OPTIONS}
          value={filters.availability}
          onChange={(v) => onChange({ availability: v })}
        />
      </FilterSection>

      <FilterSection title="Verified badges">
        <ChipMultiSelect
          label="Verified badges"
          options={VERIFIED_BADGES}
          value={filters.badges}
          onChange={(v) => onChange({ badges: v })}
        />
      </FilterSection>

      <FilterSection title="Languages">
        <ChipMultiSelect
          label="Languages"
          options={LANGUAGE_OPTIONS}
          value={filters.languages}
          onChange={(v) => onChange({ languages: v })}
        />
      </FilterSection>

      <FilterSection title="Work style">
        <ChipMultiSelect<WorkStyle>
          label="Work style"
          options={WORK_STYLES}
          value={filters.workStyles}
          onChange={(v) => onChange({ workStyles: v })}
        />
      </FilterSection>
    </div>
  );
}

/** Pure filter — runs client-side over the candidate list. */
export function filterCandidates<T extends {
  name: string;
  headline: string;
  location: string;
  workStyle: WorkStyle;
  skills: { name: string; verified: boolean }[];
  expectedSalary: number;
  availability: Availability;
  languages: string[];
  experience: ExperienceLevel;
}>(list: T[], f: CandidateFilters): T[] {
  const q = f.query.trim().toLowerCase();
  const loc = f.location.trim().toLowerCase();

  return list.filter((c) => {
    if (q && !(`${c.name} ${c.headline}`.toLowerCase().includes(q))) {
      const inSkills = c.skills.some((s) => s.name.toLowerCase().includes(q));
      if (!inSkills) return false;
    }
    if (loc && !c.location.toLowerCase().includes(loc)) return false;
    if (f.workStyles.length && !f.workStyles.includes(c.workStyle)) return false;
    if (f.experience.length && !f.experience.includes(c.experience)) return false;
    if (f.availability.length && !f.availability.includes(c.availability))
      return false;
    if (
      c.expectedSalary < f.salary[0] ||
      c.expectedSalary > f.salary[1]
    )
      return false;
    if (
      f.skills.length &&
      !f.skills.every((skill) =>
        c.skills.some((s) => s.name === skill),
      )
    )
      return false;
    if (
      f.badges.length &&
      !f.badges.every((badge) =>
        c.skills.some((s) => s.name === badge && s.verified),
      )
    )
      return false;
    if (
      f.languages.length &&
      !f.languages.every((lang) => c.languages.includes(lang))
    )
      return false;
    return true;
  });
}
