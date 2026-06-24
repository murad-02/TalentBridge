"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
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
} from "@/components/ui";
import { salaryReport } from "./data";

const steps = [
  { key: "role", label: "Role" },
  { key: "location", label: "Location" },
  { key: "experience", label: "Experience" },
  { key: "comp", label: "Compensation" },
] as const;

const experienceLevels = ["Entry", "Mid", "Senior", "Lead", "Executive"];

function formatUSD(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function SalaryPrepTab({
  onRolePlay,
}: {
  onRolePlay?: () => void;
}) {
  const [step, setStep] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [form, setForm] = React.useState({
    role: "",
    location: "",
    experience: "Senior",
    current: "",
    target: "",
  });

  const update = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const canContinue =
    (step === 0 && form.role.trim()) ||
    (step === 1 && form.location.trim()) ||
    step === 2 ||
    (step === 3 && form.current.trim() && form.target.trim());

  if (done) {
    return <SalaryReport onRolePlay={onRolePlay} onRestart={() => {
      setDone(false);
      setStep(0);
    }} />;
  }

  return (
    <div className="mx-auto max-w-reading">
      <Card>
        <Card.Body className="space-y-6">
          <div>
            <Progress value={((step + 1) / steps.length) * 100} />
            <p className="mt-3 text-xs uppercase tracking-widest text-muted">
              Step {step + 1} of {steps.length} · {steps[step].label}
            </p>
          </div>

          {step === 0 && (
            <Field label="What role are you negotiating for?" htmlFor="sp-role">
              <Input
                id="sp-role"
                value={form.role}
                onChange={(e) => update("role", e.target.value)}
                placeholder="e.g. Senior Product Designer"
                data-testid="coach-salary-role"
              />
            </Field>
          )}

          {step === 1 && (
            <Field label="Where is the role based?" htmlFor="sp-location">
              <Input
                id="sp-location"
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. San Francisco, CA"
                data-testid="coach-salary-location"
              />
            </Field>
          )}

          {step === 2 && (
            <Field label="Your experience level" htmlFor="sp-exp">
              <Select
                value={form.experience}
                onValueChange={(v) => update("experience", v)}
              >
                <SelectTrigger id="sp-exp" data-testid="coach-salary-experience">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {experienceLevels.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Field label="Current base salary" htmlFor="sp-current">
                <Input
                  id="sp-current"
                  inputMode="numeric"
                  value={form.current}
                  onChange={(e) => update("current", e.target.value)}
                  placeholder="e.g. 150000"
                  data-testid="coach-salary-current"
                />
              </Field>
              <Field label="Target base salary" htmlFor="sp-target">
                <Input
                  id="sp-target"
                  inputMode="numeric"
                  value={form.target}
                  onChange={(e) => update("target", e.target.value)}
                  placeholder="e.g. 185000"
                  data-testid="coach-salary-target"
                />
              </Field>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-border-subtle pt-5">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              Back
            </Button>
            <Button
              disabled={!canContinue}
              onClick={() => {
                if (step < steps.length - 1) setStep((s) => s + 1);
                else setDone(true);
              }}
              data-testid="coach-salary-continue"
            >
              {step < steps.length - 1 ? "Continue" : "See my report"}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

function SalaryReport({
  onRolePlay,
  onRestart,
}: {
  onRolePlay?: () => void;
  onRestart: () => void;
}) {
  const max = salaryReport.percentiles[salaryReport.percentiles.length - 1].value;
  return (
    <div className="mx-auto max-w-reading space-y-6">
      <Card>
        <Card.Header>
          <Card.Title>Salary intelligence</Card.Title>
          <Card.Description>
            Market median for this role is{" "}
            <span className="font-medium text-ink">
              {formatUSD(salaryReport.median)}
            </span>
            .
          </Card.Description>
        </Card.Header>
        <Card.Body className="space-y-4">
          {salaryReport.percentiles.map((p) => (
            <div key={p.label} className="flex items-center gap-3">
              <span className="w-10 shrink-0 text-xs text-muted">
                {p.label}
              </span>
              <div className="h-6 flex-1 overflow-hidden rounded-sm bg-surface-2">
                <div
                  className="flex h-full items-center justify-end rounded-sm bg-ink px-2 text-xs font-medium tabular-nums text-paper"
                  style={{ width: `${(p.value / max) * 100}%` }}
                >
                  {formatUSD(p.value)}
                </div>
              </div>
            </div>
          ))}
        </Card.Body>
      </Card>

      <Card>
        <Card.Header>
          <Card.Title className="text-base">How to negotiate</Card.Title>
        </Card.Header>
        <Card.Body>
          <ol className="space-y-3">
            {salaryReport.script.map((line, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-ink">
                  {i + 1}
                </span>
                {line}
              </li>
            ))}
          </ol>
        </Card.Body>
        <Card.Footer className="justify-between">
          <Button variant="ghost" onClick={onRestart}>
            Start over
          </Button>
          <Button onClick={onRolePlay} data-testid="coach-salary-roleplay">
            Run a negotiation role-play
            <ArrowRight strokeWidth={1.75} />
          </Button>
        </Card.Footer>
      </Card>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
