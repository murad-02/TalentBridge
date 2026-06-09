"use client";

import * as React from "react";
import { Search } from "lucide-react";
import {
  Input,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Slider,
  Label,
} from "@/components/ui";
import {
  WORK_TYPES,
  EXPERIENCE_LEVELS,
  POSTED_OPTIONS,
  LOCATIONS,
  MATCH_MIN,
  MATCH_MAX,
  type WorkType,
  type ExperienceLevel,
  type PostedKey,
} from "./data";
import { type Filters } from "./filtering";
import { FilterSection } from "./filter-section";
import { ChipMultiSelect } from "./chip-multi-select";
import { SalaryRange } from "./salary-range";
import { SkillsFilter } from "./skills-filter";

/**
 * Sticky filter panel (Module 6). Each section is collapsible. Changes are
 * pushed up immediately via `onChange`; the page debounces the actual query.
 */
export function FilterPanel({
  filters,
  onChange,
  onReset,
}: {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
}) {
  const locationListId = React.useId();

  return (
    <div>
      {/* Keyword search */}
      <div className="relative">
        <Search
          strokeWidth={1.75}
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-2"
          aria-hidden
        />
        <Input
          value={filters.query}
          onChange={(e) => onChange({ query: e.target.value })}
          placeholder="Search by title, company, or keyword"
          aria-label="Search by title, company, or keyword"
          className="pl-9"
        />
      </div>

      <FilterSection title="Location">
        <div className="space-y-3">
          <Input
            value={filters.location}
            onChange={(e) => onChange({ location: e.target.value })}
            placeholder="City or region"
            aria-label="Location"
            list={locationListId}
          />
          <datalist id={locationListId}>
            {LOCATIONS.map((l) => (
              <option key={l} value={l} />
            ))}
          </datalist>
          <label className="flex cursor-pointer items-center gap-2.5">
            <Checkbox
              checked={filters.remoteOnly}
              onCheckedChange={(v) => onChange({ remoteOnly: v === true })}
            />
            <span className="text-sm text-ink-2">Remote only</span>
          </label>
        </div>
      </FilterSection>

      <FilterSection title="Work type">
        <ChipMultiSelect<WorkType>
          label="Work type"
          options={WORK_TYPES}
          value={filters.workTypes}
          onChange={(v) => onChange({ workTypes: v })}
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

      <FilterSection title="Salary">
        <SalaryRange
          value={filters.salary}
          currency={filters.currency}
          onValueChange={(v) => onChange({ salary: v })}
          onCurrencyChange={(c) => onChange({ currency: c })}
        />
      </FilterSection>

      <FilterSection title="Posted within">
        <RadioGroup
          value={filters.postedWithin}
          onValueChange={(v) => onChange({ postedWithin: v as PostedKey })}
        >
          {POSTED_OPTIONS.map((opt) => (
            <div key={opt.value} className="flex items-center gap-2.5">
              <RadioGroupItem value={opt.value} id={`posted-${opt.value}`} />
              <Label
                htmlFor={`posted-${opt.value}`}
                className="cursor-pointer text-sm font-normal text-ink-2"
              >
                {opt.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </FilterSection>

      <FilterSection title="Skills">
        <SkillsFilter
          value={filters.skills}
          onChange={(v) => onChange({ skills: v })}
        />
      </FilterSection>

      <FilterSection title="Match score">
        <div className="space-y-3">
          <p className="text-sm font-medium text-ink">
            {filters.minMatch}% minimum
          </p>
          <Slider
            value={[filters.minMatch]}
            min={MATCH_MIN}
            max={MATCH_MAX}
            step={1}
            onValueChange={(v) => onChange({ minMatch: v[0] })}
            aria-label="Minimum match score"
            className="py-1"
          />
        </div>
      </FilterSection>

      <div className="pt-4">
        <button
          type="button"
          onClick={onReset}
          className="rounded-sm text-sm font-medium text-muted transition-colors duration-fast hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
