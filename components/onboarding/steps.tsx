"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import {
  Badge,
  Button,
  Chip,
  FieldHint,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { ChoiceChip } from "./choice-chip";
import { SkillsInput } from "./skills-input";
import { ExperienceBlock } from "./experience-block";
import {
  CAREER_GOALS,
  CURRENCIES,
  JOB_TYPES,
  WORK_STYLES,
} from "@/lib/onboarding-data";
import {
  emptyExperience,
  STEP_META,
  type StepProps,
} from "./types";

function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item)
    ? list.filter((i) => i !== item)
    : [...list, item];
}

/* Step 1 — Career goals */
export function StepGoals({ form, update }: StepProps) {
  return (
    <div role="group" aria-label="Career goals" className="flex flex-wrap gap-3">
      {CAREER_GOALS.map((goal) => (
        <ChoiceChip
          key={goal}
          selected={form.goals.includes(goal)}
          onClick={() => update({ goals: toggle(form.goals, goal) })}
        >
          {goal}
        </ChoiceChip>
      ))}
    </div>
  );
}

/* Step 2 — Identity basics */
export function StepIdentity({ form, update }: StepProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="fullName">Full name</Label>
        <Input
          id="fullName"
          value={form.fullName}
          onChange={(e) => update({ fullName: e.target.value })}
          placeholder="Jordan Avery"
          autoComplete="name"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="headline">Headline</Label>
        <Input
          id="headline"
          value={form.headline}
          onChange={(e) => update({ headline: e.target.value })}
          placeholder="Product designer focused on fintech"
        />
        <FieldHint>
          One line — how you&apos;d introduce yourself professionally.
        </FieldHint>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          value={form.location}
          onChange={(e) => update({ location: e.target.value })}
          placeholder="Start typing a city"
          list="location-options"
          autoComplete="address-level2"
        />
        <datalist id="location-options">
          {[
            "San Francisco, CA",
            "New York, NY",
            "Austin, TX",
            "Seattle, WA",
            "London, UK",
            "Berlin, DE",
            "Toronto, ON",
            "Remote",
          ].map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone" optional>
          Phone
        </Label>
        <Input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => update({ phone: e.target.value })}
          placeholder="+1 (555) 000-0000"
          autoComplete="tel"
        />
        <FieldHint>
          We only use this for important account messages.
        </FieldHint>
      </div>
    </div>
  );
}

/* Step 3 — Skills */
export function StepSkills({ form, update }: StepProps) {
  return (
    <SkillsInput
      value={form.skills}
      onChange={(skills) => update({ skills })}
    />
  );
}

/* Step 4 — Experience */
export function StepExperience({
  form,
  update,
  onSkip,
}: StepProps & { onSkip: () => void }) {
  const experiences = form.experiences;

  React.useEffect(() => {
    if (experiences.length === 0) {
      update({ experiences: [emptyExperience()] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const patchAt = (id: string, patch: Partial<(typeof experiences)[number]>) =>
    update({
      experiences: experiences.map((exp) =>
        exp.id === id ? { ...exp, ...patch } : exp,
      ),
    });

  const removeAt = (id: string) =>
    update({ experiences: experiences.filter((exp) => exp.id !== id) });

  const addRole = () =>
    update({ experiences: [...experiences, emptyExperience()] });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">
          Tell us about your most recent role.
        </p>
        <button
          type="button"
          onClick={onSkip}
          className="rounded-sm text-sm font-medium text-muted underline underline-offset-2 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Skip for now
        </button>
      </div>

      {experiences.map((exp, i) => (
        <ExperienceBlock
          key={exp.id}
          experience={exp}
          index={i}
          defaultOpen={i === 0}
          onChange={(patch) => patchAt(exp.id, patch)}
          onRemove={
            experiences.length > 1 ? () => removeAt(exp.id) : undefined
          }
        />
      ))}

      <Button variant="ghost" size="sm" onClick={addRole}>
        <Plus /> Add another role
      </Button>
    </div>
  );
}

/* Step 5 — Preferences */
export function StepPreferences({ form, update }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <Label htmlFor="salary">Salary expectation</Label>
        <div className="flex gap-2">
          <Select
            value={form.currency}
            onValueChange={(currency) => update({ currency })}
          >
            <SelectTrigger className="w-24 shrink-0" id="currency">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CURRENCIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            id="salary"
            inputMode="numeric"
            value={form.salary}
            onChange={(e) =>
              update({ salary: e.target.value.replace(/[^\d,]/g, "") })
            }
            placeholder="120,000"
          />
        </div>
        <FieldHint>
          We never show this to employers without your permission.
        </FieldHint>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="workstyle">Work style</Label>
        <Tabs
          value={form.workStyle}
          onValueChange={(workStyle) => update({ workStyle })}
        >
          <TabsList id="workstyle" className="grid w-full grid-cols-4 gap-4">
            {WORK_STYLES.map((style) => (
              <TabsTrigger
                key={style}
                value={style}
                className="justify-center text-center"
              >
                {style}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="space-y-2">
        <Label>Job types</Label>
        <div className="flex flex-wrap gap-3">
          {JOB_TYPES.map((type) => (
            <ChoiceChip
              key={type}
              selected={form.jobTypes.includes(type)}
              onClick={() =>
                update({ jobTypes: toggle(form.jobTypes, type) })
              }
            >
              {type}
            </ChoiceChip>
          ))}
        </div>
      </div>

      <div className="space-y-2 border-t border-border-subtle pt-5">
        <label className="flex items-center justify-between gap-4">
          <span className="text-sm font-medium text-ink">
            Hide my profile from my current employer.
          </span>
          <Switch
            checked={form.stealth}
            onCheckedChange={(stealth) => update({ stealth })}
          />
        </label>
        {form.stealth && (
          <p className="text-xs text-muted">Stealth mode active</p>
        )}
      </div>
    </div>
  );
}

/* Step 6 — Review */
function ReviewGroup({
  step,
  title,
  goToStep,
  children,
}: {
  step: number;
  title: string;
  goToStep: (step: number) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border-subtle py-4 first:pt-0 last:border-0">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        <Button variant="ghost" size="sm" onClick={() => goToStep(step)}>
          Edit
        </Button>
      </div>
      <div className="mt-2 text-sm text-ink-2">{children}</div>
    </div>
  );
}

export function StepReview({
  form,
  goToStep,
}: {
  form: StepProps["form"];
  goToStep: (step: number) => void;
}) {
  const empty = <span className="text-muted">Not provided</span>;
  return (
    <div>
      <ReviewGroup step={1} title={STEP_META[0].title} goToStep={goToStep}>
        {form.goals.length ? (
          <div className="flex flex-wrap gap-2">
            {form.goals.map((g) => (
              <Chip key={g}>{g}</Chip>
            ))}
          </div>
        ) : (
          empty
        )}
      </ReviewGroup>

      <ReviewGroup step={2} title={STEP_META[1].title} goToStep={goToStep}>
        <dl className="space-y-1">
          <div className="flex gap-2">
            <dt className="text-muted">Name:</dt>
            <dd>{form.fullName || empty}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted">Headline:</dt>
            <dd>{form.headline || empty}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted">Location:</dt>
            <dd>{form.location || empty}</dd>
          </div>
          {form.phone && (
            <div className="flex gap-2">
              <dt className="text-muted">Phone:</dt>
              <dd>{form.phone}</dd>
            </div>
          )}
        </dl>
      </ReviewGroup>

      <ReviewGroup step={3} title={STEP_META[2].title} goToStep={goToStep}>
        {form.skills.length ? (
          <div className="flex flex-wrap gap-2">
            {form.skills.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        ) : (
          empty
        )}
      </ReviewGroup>

      <ReviewGroup step={4} title={STEP_META[3].title} goToStep={goToStep}>
        {form.experiences.filter((e) => e.company || e.title).length ? (
          <ul className="space-y-1">
            {form.experiences
              .filter((e) => e.company || e.title)
              .map((e) => (
                <li key={e.id}>
                  {[e.title, e.company].filter(Boolean).join(" · ")}
                  {e.current ? " (current)" : ""}
                </li>
              ))}
          </ul>
        ) : (
          empty
        )}
      </ReviewGroup>

      <ReviewGroup step={5} title={STEP_META[4].title} goToStep={goToStep}>
        <dl className="space-y-1">
          <div className="flex gap-2">
            <dt className="text-muted">Salary:</dt>
            <dd>
              {form.salary ? `${form.currency} ${form.salary}` : empty}
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted">Work style:</dt>
            <dd>{form.workStyle || empty}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted">Job types:</dt>
            <dd>{form.jobTypes.length ? form.jobTypes.join(", ") : empty}</dd>
          </div>
          {form.stealth && (
            <div className="pt-1">
              <Badge>Stealth mode active</Badge>
            </div>
          )}
        </dl>
      </ReviewGroup>
    </div>
  );
}
