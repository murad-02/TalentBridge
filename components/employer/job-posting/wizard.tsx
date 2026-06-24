"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Check, ExternalLink, Share2, X } from "lucide-react";
import {
  Button,
  Card,
  Chip,
  Input,
  Label,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/utils";

// The rich text editor pulls in TipTap/ProseMirror — load it only when the
// description step is reached (§3.5 performance budget).
const DescriptionEditor = dynamic(
  () => import("./description-editor").then((m) => m.DescriptionEditor),
  {
    ssr: false,
    loading: () => <Skeleton className="h-80 w-full" />,
  },
);
import {
  benefitOptions,
  commonTitles,
  currencies,
  departments,
  remoteOptions,
  roleTypes,
} from "./data";

const TOTAL_STEPS = 5;
const STEP_META = [
  { title: "Role basics", description: "The essentials candidates filter by." },
  {
    title: "Description",
    description: "Describe the role. Generate a draft, then make it yours.",
  },
  { title: "Skills", description: "What's required, and what's a bonus." },
  {
    title: "Compensation",
    description: "Salary ranges are required on TalentBridge.",
  },
  { title: "Review & post", description: "Check everything, then publish." },
];

interface JobForm {
  title: string;
  department: string;
  roleType: string;
  location: string;
  remote: string;
  descriptionHtml: string;
  descriptionText: string;
  required: string[];
  niceToHave: string[];
  tested: string[];
  currency: string;
  salaryMin: string;
  salaryMax: string;
  equity: string;
  bonus: string;
  benefits: string[];
}

const defaultForm: JobForm = {
  title: "",
  department: "",
  roleType: "Full-time",
  location: "",
  remote: "No",
  descriptionHtml: "",
  descriptionText: "",
  required: [],
  niceToHave: [],
  tested: [],
  currency: "USD",
  salaryMin: "",
  salaryMax: "",
  equity: "",
  bonus: "",
  benefits: [],
};

function isStepValid(step: number, f: JobForm): boolean {
  switch (step) {
    case 1:
      return Boolean(f.title.trim() && f.department && f.location.trim());
    case 4:
      return Boolean(f.salaryMin.trim() && f.salaryMax.trim());
    default:
      return true;
  }
}

/* ------------------------------- Helpers -------------------------------- */

function Segmented({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          aria-pressed={value === opt}
          className={cn(
            "rounded-md border px-3 py-1.5 text-sm font-medium transition-colors duration-fast ease-ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
            value === opt
              ? "border-ink bg-ink text-paper"
              : "border-border bg-surface text-ink-2 hover:border-border-strong",
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function SkillsInput({
  skills,
  tested,
  onChange,
  onToggleTest,
  testId,
}: {
  skills: string[];
  tested: string[];
  onChange: (next: string[]) => void;
  onToggleTest: (skill: string) => void;
  testId: string;
}) {
  const [value, setValue] = React.useState("");

  function add() {
    const name = value.trim();
    if (!name || skills.length >= 8) return;
    if (skills.some((s) => s.toLowerCase() === name.toLowerCase())) {
      setValue("");
      return;
    }
    onChange([...skills, name]);
    setValue("");
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={skills.length >= 8 ? "Maximum 8 skills" : "Add a skill"}
          disabled={skills.length >= 8}
          aria-label="Add a skill"
          data-testid={testId}
        />
        <Button
          type="button"
          variant="secondary"
          onClick={add}
          disabled={!value.trim() || skills.length >= 8}
        >
          Add
        </Button>
      </div>
      {skills.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => {
            const isTested = tested.includes(skill);
            return (
              <li
                key={skill}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-surface py-0.5 pl-3 pr-1 text-sm"
              >
                <span className="text-ink-2">{skill}</span>
                <button
                  type="button"
                  onClick={() => onToggleTest(skill)}
                  className={cn(
                    "ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium transition-colors duration-fast",
                    isTested
                      ? "bg-success-soft text-success"
                      : "text-accent hover:bg-surface-2",
                  )}
                >
                  {isTested ? (
                    <>
                      <Check strokeWidth={2} className="size-3" />
                      Tested
                    </>
                  ) : (
                    "Test this"
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onChange(skills.filter((s) => s !== skill))}
                  aria-label={`Remove ${skill}`}
                  className="inline-flex size-5 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <X strokeWidth={2} className="size-3" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <p className="text-xs text-muted">{skills.length} / 8</p>
    </div>
  );
}

function SummaryRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-border-subtle py-3 last:border-0 sm:flex-row sm:gap-4">
      <span className="w-40 shrink-0 text-sm text-muted">{label}</span>
      <span className="text-sm text-ink-2">{children}</span>
    </div>
  );
}

/* -------------------------------- Wizard -------------------------------- */

export function JobPostingWizard() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState<JobForm>(defaultForm);
  const [posting, setPosting] = React.useState(false);
  const [posted, setPosted] = React.useState(false);

  const update = (patch: Partial<JobForm>) =>
    setForm((prev) => ({ ...prev, ...patch }));

  const meta = STEP_META[step - 1];
  const valid = isStepValid(step, form);
  const isLast = step === TOTAL_STEPS;

  const slug =
    form.title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "your-new-role";

  function toggleTest(skill: string) {
    update({
      tested: form.tested.includes(skill)
        ? form.tested.filter((s) => s !== skill)
        : [...form.tested, skill],
    });
  }

  function toggleBenefit(benefit: string) {
    update({
      benefits: form.benefits.includes(benefit)
        ? form.benefits.filter((b) => b !== benefit)
        : [...form.benefits, benefit],
    });
  }

  function post() {
    setPosting(true);
    window.setTimeout(() => {
      setPosting(false);
      setPosted(true);
    }, 1000);
  }

  /* ----------------------------- Success view ---------------------------- */
  if (posted) {
    return (
      <div className="mx-auto max-w-[720px]">
        <Card>
          <Card.Body className="flex flex-col items-center gap-4 py-10 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-sm font-medium text-success">
              <BadgeCheck strokeWidth={1.75} className="size-4" />
              Job posted
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-ink">
              {form.title || "Your role"} is live
            </h1>
            <p className="text-sm text-muted">
              Candidates can now find and apply to this role.
            </p>
            <code className="rounded-md border border-border bg-surface-2 px-3 py-1.5 text-sm text-ink-2">
              talentbridge.com/jobs/{slug}
            </code>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="secondary"
                onClick={() =>
                  toast({ title: "Link copied", variant: "success" })
                }
              >
                <Share2 strokeWidth={1.75} />
                Share
              </Button>
              <Button onClick={() => router.push("/employer/dashboard")}>
                View applicants
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setForm(defaultForm);
                  setStep(1);
                  setPosted(false);
                }}
              >
                Post another role
              </Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[720px]">
      <Progress value={(step / TOTAL_STEPS) * 100} className="rounded-none" />
      <p className="mt-4 text-xs font-medium uppercase tracking-widest text-muted">
        Step {step} of {TOTAL_STEPS}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink">
            {meta.title}
          </h1>
          <p className="mt-2 text-base text-muted leading-relaxed">
            {meta.description}
          </p>

          <div className="mt-8 space-y-6">
            {/* Step 1 — Role basics */}
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="job-title">Job title</Label>
                  <Input
                    id="job-title"
                    list="common-titles"
                    value={form.title}
                    onChange={(e) => update({ title: e.target.value })}
                    placeholder="e.g. Senior Product Designer"
                    data-testid="job-title"
                  />
                  <datalist id="common-titles">
                    {commonTitles.map((t) => (
                      <option key={t} value={t} />
                    ))}
                  </datalist>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="job-department">Department</Label>
                  <Select
                    value={form.department}
                    onValueChange={(v) => update({ department: v })}
                  >
                    <SelectTrigger id="job-department">
                      <SelectValue placeholder="Select a department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Role type</Label>
                  <Segmented
                    label="Role type"
                    options={roleTypes}
                    value={form.roleType}
                    onChange={(v) => update({ roleType: v })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="job-location">Location</Label>
                  <Input
                    id="job-location"
                    value={form.location}
                    onChange={(e) => update({ location: e.target.value })}
                    placeholder="e.g. San Francisco, CA"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Remote</Label>
                  <Segmented
                    label="Remote"
                    options={remoteOptions}
                    value={form.remote}
                    onChange={(v) => update({ remote: v })}
                  />
                </div>
              </>
            )}

            {/* Step 2 — Description */}
            {step === 2 && (
              <DescriptionEditor
                title={form.title}
                html={form.descriptionHtml}
                onChange={({ html, text }) =>
                  update({ descriptionHtml: html, descriptionText: text })
                }
              />
            )}

            {/* Step 3 — Skills */}
            {step === 3 && (
              <>
                <div className="space-y-2">
                  <Label>Required skills</Label>
                  <SkillsInput
                    skills={form.required}
                    tested={form.tested}
                    onChange={(next) => update({ required: next })}
                    onToggleTest={toggleTest}
                    testId="job-required-skill"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Nice-to-have skills</Label>
                  <SkillsInput
                    skills={form.niceToHave}
                    tested={form.tested}
                    onChange={(next) => update({ niceToHave: next })}
                    onToggleTest={toggleTest}
                    testId="job-nice-skill"
                  />
                </div>
                <p className="text-xs text-muted">
                  &quot;Test this&quot; attaches a short skill assessment to the
                  role, so candidates can verify the skill.
                </p>
              </>
            )}

            {/* Step 4 — Compensation */}
            {step === 4 && (
              <>
                <div className="space-y-2">
                  <Label>Salary range</Label>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Select
                      value={form.currency}
                      onValueChange={(v) => update({ currency: v })}
                    >
                      <SelectTrigger className="sm:w-28">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      inputMode="numeric"
                      value={form.salaryMin}
                      onChange={(e) => update({ salaryMin: e.target.value })}
                      placeholder="Minimum"
                      aria-label="Minimum salary"
                      data-testid="job-salary-min"
                    />
                    <span className="hidden text-muted sm:block">to</span>
                    <Input
                      inputMode="numeric"
                      value={form.salaryMax}
                      onChange={(e) => update({ salaryMax: e.target.value })}
                      placeholder="Maximum"
                      aria-label="Maximum salary"
                      data-testid="job-salary-max"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="job-equity" optional>
                      Equity (%)
                    </Label>
                    <Input
                      id="job-equity"
                      inputMode="decimal"
                      value={form.equity}
                      onChange={(e) => update({ equity: e.target.value })}
                      placeholder="e.g. 0.25"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="job-bonus" optional>
                      Bonus (%)
                    </Label>
                    <Input
                      id="job-bonus"
                      inputMode="decimal"
                      value={form.bonus}
                      onChange={(e) => update({ bonus: e.target.value })}
                      placeholder="e.g. 10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Benefits</Label>
                  <div className="flex flex-wrap gap-2">
                    {benefitOptions.map((b) => (
                      <Chip
                        key={b}
                        asChild
                        interactive
                        selected={form.benefits.includes(b)}
                        className="cursor-pointer"
                      >
                        <button type="button" onClick={() => toggleBenefit(b)}>
                          {b}
                        </button>
                      </Chip>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-muted">
                  Listings without salary ranges are not allowed on
                  TalentBridge. Transparency improves both response and
                  offer-acceptance rates.
                </p>
              </>
            )}

            {/* Step 5 — Review & post */}
            {step === 5 && (
              <Card>
                <Card.Body className="py-2">
                  <SummaryRow label="Title">
                    {form.title || "—"}
                  </SummaryRow>
                  <SummaryRow label="Department">
                    {form.department || "—"}
                  </SummaryRow>
                  <SummaryRow label="Type">
                    {form.roleType} · {form.remote} remote
                  </SummaryRow>
                  <SummaryRow label="Location">
                    {form.location || "—"}
                  </SummaryRow>
                  <SummaryRow label="Required skills">
                    {form.required.length ? form.required.join(", ") : "—"}
                  </SummaryRow>
                  <SummaryRow label="Nice-to-have">
                    {form.niceToHave.length ? form.niceToHave.join(", ") : "—"}
                  </SummaryRow>
                  <SummaryRow label="Salary">
                    {form.salaryMin && form.salaryMax
                      ? `${form.currency} ${form.salaryMin} – ${form.salaryMax}`
                      : "—"}
                  </SummaryRow>
                  <SummaryRow label="Benefits">
                    {form.benefits.length ? form.benefits.join(", ") : "—"}
                  </SummaryRow>
                  <SummaryRow label="Description">
                    {form.descriptionText
                      ? `${form.descriptionText.slice(0, 120)}${form.descriptionText.length > 120 ? "…" : ""}`
                      : "—"}
                  </SummaryRow>
                </Card.Body>
              </Card>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer nav */}
      <div className="mt-12 flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={() =>
            step > 1 ? setStep((s) => s - 1) : router.push("/employer/dashboard")
          }
        >
          Back
        </Button>

        {isLast ? (
          <div className="flex flex-wrap items-center justify-end gap-3">
            <Button
              variant="ghost"
              onClick={() => toast({ title: "Saved as draft", variant: "success" })}
            >
              Save as draft
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.open(`/jobs/job-1`, "_blank")}
            >
              <ExternalLink strokeWidth={1.75} />
              Preview as candidate
            </Button>
            <Button onClick={post} loading={posting} data-testid="job-post">
              Post job
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => setStep((s) => s + 1)}
            disabled={!valid}
            data-testid="job-continue"
          >
            {step === 4 ? "Review" : step === 3 ? "Add compensation" : "Continue"}
          </Button>
        )}
      </div>
    </div>
  );
}
