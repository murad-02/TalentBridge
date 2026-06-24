"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  Check,
  ImagePlus,
  ShieldCheck,
  Upload,
} from "lucide-react";
import {
  Button,
  Card,
  Input,
  Label,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@/components/ui";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import { cn } from "@/lib/utils";

const TOTAL_STEPS = 4;

const STEP_META = [
  {
    title: "Company basics",
    description: "Tell candidates who you are. This appears on your job posts.",
  },
  {
    title: "Verification",
    description:
      "Verified employers earn candidate trust and a place in search results.",
  },
  {
    title: "Your brand",
    description: "Help candidates picture what it's like to work with you.",
  },
  {
    title: "Post your first role",
    description: "Optional — you can do this later from the dashboard.",
  },
];

const industries = [
  "Software",
  "Finance",
  "Healthcare",
  "Design",
  "Manufacturing",
  "Education",
  "Other",
];
const sizes = ["1–10", "11–50", "51–200", "201–1000", "1000+"];

interface Form {
  name: string;
  logo: boolean;
  industry: string;
  size: string;
  website: string;
  regDoc: string | null;
  culture: string;
  videoLink: string;
  photos: number;
  jobTitle: string;
  jobLocation: string;
}

const defaultForm: Form = {
  name: "",
  logo: false,
  industry: "",
  size: "",
  website: "",
  regDoc: null,
  culture: "",
  videoLink: "",
  photos: 0,
  jobTitle: "",
  jobLocation: "",
};

function isStepValid(step: number, form: Form): boolean {
  switch (step) {
    case 1:
      return Boolean(form.name.trim() && form.industry && form.size);
    case 2:
    case 3:
    case 4:
      return true;
    default:
      return false;
  }
}

export default function EmployerOnboardingPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState<Form>(defaultForm);
  const [loading, setLoading] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const update = (patch: Partial<Form>) =>
    setForm((prev) => ({ ...prev, ...patch }));

  const meta = STEP_META[step - 1];
  const valid = isStepValid(step, form);
  const isLast = step === TOTAL_STEPS;

  const finish = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 1000);
  };

  const goDashboard = () => {
    setLeaving(true);
    setTimeout(() => router.push("/employer/dashboard"), 240);
  };

  /* ----------------------------- Success card ---------------------------- */
  if (done) {
    return (
      <div
        className={cn(
          "flex min-h-screen items-center justify-center bg-paper px-6 transition-opacity [transition-duration:240ms] ease-ease",
          leaving ? "opacity-0" : "opacity-100",
        )}
      >
        <Card className="w-full max-w-md text-center">
          <Card.Body className="flex flex-col items-center gap-4 py-10">
            <span className="flex size-14 items-center justify-center rounded-full bg-success-soft text-success">
              <BadgeCheck strokeWidth={1.75} className="size-7" aria-hidden />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-ink">
                You&apos;re a verified employer
              </h1>
              <p className="mt-2 text-base text-muted leading-relaxed">
                Your company profile is live. Candidates can now see your
                verified badge on every role you post.
              </p>
            </div>
            <Button size="lg" onClick={goDashboard} className="mt-2">
              Go to dashboard
            </Button>
          </Card.Body>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      <a href="#employer-onboarding-main" className="skip-link">
        Skip to content
      </a>

      <Progress value={(step / TOTAL_STEPS) * 100} className="h-1 rounded-none" />

      <main
        id="employer-onboarding-main"
        className="mx-auto flex min-h-[calc(100vh-4px)] max-w-[640px] flex-col px-6 py-12"
      >
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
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
                {step === 1 && <StepBasics form={form} update={update} />}
                {step === 2 && <StepVerification form={form} update={update} />}
                {step === 3 && <StepBrand form={form} update={update} />}
                {step === 4 && <StepFirstJob form={form} update={update} />}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => (step > 1 ? setStep((s) => s - 1) : router.push("/"))}
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            {isLast && (
              <Button variant="ghost" onClick={finish}>
                Skip for now
              </Button>
            )}
            {isLast ? (
              <Button onClick={finish} loading={loading}>
                Finish setup
              </Button>
            ) : (
              <Button onClick={() => setStep((s) => s + 1)} disabled={!valid}>
                Continue
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

/* ------------------------------- Steps ---------------------------------- */

function Field({
  label,
  htmlFor,
  hint,
  optional,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} optional={optional}>
        {label}
      </Label>
      {children}
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}

function StepBasics({
  form,
  update,
}: {
  form: Form;
  update: (p: Partial<Form>) => void;
}) {
  return (
    <>
      <Field label="Company name" htmlFor="co-name">
        <Input
          id="co-name"
          value={form.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="e.g. Northwind Labs"
          data-testid="employer-onboarding-name"
        />
      </Field>

      <Field label="Logo" optional>
        <div className="flex items-center gap-4">
          <CompanyLogo name={form.name || "?"} size={56} />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => update({ logo: true })}
          >
            <Upload strokeWidth={1.75} />
            {form.logo ? "Logo uploaded" : "Upload logo"}
          </Button>
        </div>
      </Field>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Industry" htmlFor="co-industry">
          <Select
            value={form.industry}
            onValueChange={(v) => update({ industry: v })}
          >
            <SelectTrigger id="co-industry" data-testid="employer-onboarding-industry">
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((i) => (
                <SelectItem key={i} value={i}>
                  {i}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label="Company size" htmlFor="co-size">
          <Select value={form.size} onValueChange={(v) => update({ size: v })}>
            <SelectTrigger id="co-size">
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              {sizes.map((s) => (
                <SelectItem key={s} value={s}>
                  {s} employees
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label="Website" htmlFor="co-website" optional>
        <Input
          id="co-website"
          type="url"
          value={form.website}
          onChange={(e) => update({ website: e.target.value })}
          placeholder="https://"
        />
      </Field>
    </>
  );
}

function StepVerification({
  form,
  update,
}: {
  form: Form;
  update: (p: Partial<Form>) => void;
}) {
  return (
    <>
      <Field
        label="Business registration document"
        hint="A registration certificate or equivalent. PDF or image, up to 10 MB."
      >
        {form.regDoc ? (
          <div className="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3">
            <span className="text-sm text-ink-2">{form.regDoc}</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
              <Check strokeWidth={2} className="size-3.5" />
              Uploaded
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => update({ regDoc: "registration.pdf" })}
            className="flex w-full flex-col items-center gap-2 rounded-lg border border-dashed border-border-strong bg-surface px-4 py-8 text-muted transition-colors duration-fast hover:border-ink hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            data-testid="employer-onboarding-doc"
          >
            <Upload strokeWidth={1.75} className="size-6" aria-hidden />
            <span className="text-sm font-medium text-ink-2">
              Upload document
            </span>
          </button>
        )}
      </Field>

      <div className="rounded-lg border border-border-subtle p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-ink">Domain email</p>
            <p className="text-xs text-muted">
              We sent a verification link to your work address.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-2.5 py-1 text-xs font-medium text-warning">
            <ShieldCheck strokeWidth={1.75} className="size-3.5" />
            Pending
          </span>
        </div>
      </div>
    </>
  );
}

function StepBrand({
  form,
  update,
}: {
  form: Form;
  update: (p: Partial<Form>) => void;
}) {
  return (
    <>
      <Field
        label="Culture description"
        htmlFor="co-culture"
        hint={`${form.culture.length} / 600`}
        optional
      >
        <Textarea
          id="co-culture"
          rows={5}
          maxLength={600}
          value={form.culture}
          onChange={(e) => update({ culture: e.target.value })}
          placeholder="What's it like to work here? How do you make decisions, and what do you value?"
        />
      </Field>

      <Field label="Photos" optional>
        <div className="flex flex-wrap gap-3">
          {Array.from({ length: form.photos }).map((_, i) => (
            <div
              key={i}
              className="size-20 rounded-lg border border-border bg-surface-2"
              aria-label="Uploaded photo"
            />
          ))}
          {form.photos < 6 && (
            <button
              type="button"
              onClick={() => update({ photos: form.photos + 1 })}
              className="flex size-20 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border-strong text-muted transition-colors duration-fast hover:border-ink hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              aria-label="Add photo"
            >
              <ImagePlus strokeWidth={1.75} className="size-5" aria-hidden />
            </button>
          )}
        </div>
      </Field>

      <Field label="Intro video link" htmlFor="co-video" optional>
        <Input
          id="co-video"
          type="url"
          value={form.videoLink}
          onChange={(e) => update({ videoLink: e.target.value })}
          placeholder="https://"
        />
      </Field>
    </>
  );
}

function StepFirstJob({
  form,
  update,
}: {
  form: Form;
  update: (p: Partial<Form>) => void;
}) {
  return (
    <>
      <Field label="Job title" htmlFor="co-job-title" optional>
        <Input
          id="co-job-title"
          value={form.jobTitle}
          onChange={(e) => update({ jobTitle: e.target.value })}
          placeholder="e.g. Senior Product Designer"
        />
      </Field>
      <Field label="Location" htmlFor="co-job-location" optional>
        <Input
          id="co-job-location"
          value={form.jobLocation}
          onChange={(e) => update({ jobLocation: e.target.value })}
          placeholder="e.g. Remote, or San Francisco, CA"
        />
      </Field>
      <p className="text-sm text-muted">
        You can write the full description, set compensation, and add screening
        questions from the job posting flow later.
      </p>
    </>
  );
}
