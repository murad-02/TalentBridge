"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Clock } from "lucide-react";
import {
  Button,
  Card,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  RadioGroup,
  RadioGroupItem,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { ScoreRing } from "./score-ring";
import { CodeEditor } from "./code-editor";
import type { Assessment, Question } from "./data";

type Answer = number | number[] | string;

function formatClock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function gradeQuestion(question: Question, answer: Answer | undefined): boolean {
  if (question.type === "code") return true; // mock: code answers auto-pass
  if (answer == null) return false;
  if (question.type === "single") return answer === question.correct;
  // multi — exact set match
  const got = new Set(answer as number[]);
  return (
    got.size === question.correct.length &&
    question.correct.every((c) => got.has(c))
  );
}

export function AssessmentRunner({ assessment }: { assessment: Assessment }) {
  const router = useRouter();
  const { toast } = useToast();
  const questions = assessment.questions;

  const [index, setIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, Answer>>({});
  const [remaining, setRemaining] = React.useState(assessment.minutes * 60);
  const [phase, setPhase] = React.useState<"taking" | "results">("taking");
  const [exitOpen, setExitOpen] = React.useState(false);
  const [badgeAdded, setBadgeAdded] = React.useState(false);

  const submit = React.useCallback(() => setPhase("results"), []);

  // Countdown — auto-submits when it reaches zero.
  React.useEffect(() => {
    if (phase !== "taking") return;
    if (remaining <= 0) {
      submit();
      return;
    }
    const id = window.setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, remaining, submit]);

  const score = React.useMemo(() => {
    const correct = questions.reduce(
      (n, q) => n + (gradeQuestion(q, answers[q.id]) ? 1 : 0),
      0,
    );
    return Math.round((correct / questions.length) * 100);
  }, [answers, questions]);
  const passed = score >= assessment.passScore;

  const question = questions[index];
  const isLast = index === questions.length - 1;
  const lowTime = remaining <= 60;

  function setAnswer(value: Answer) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
  }

  function toggleMulti(optionIndex: number) {
    const current = (answers[question.id] as number[] | undefined) ?? [];
    const next = current.includes(optionIndex)
      ? current.filter((i) => i !== optionIndex)
      : [...current, optionIndex];
    setAnswer(next);
  }

  /* ----------------------------- Results view ---------------------------- */
  if (phase === "results") {
    return (
      <div className="min-h-screen bg-paper">
        <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
          <div className="flex flex-col items-center text-center">
            <ScoreRing value={score} passed={passed} />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.32, ease: [0.34, 1.56, 0.64, 1] }}
              className="mt-6"
            >
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium",
                  passed
                    ? "bg-success-soft text-success"
                    : "bg-warning-soft text-warning",
                )}
              >
                {passed ? (
                  <>
                    <BadgeCheck strokeWidth={1.75} className="size-4" />
                    Passed
                  </>
                ) : (
                  "Not quite this time"
                )}
              </span>
            </motion.div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink">
              {assessment.title}
            </h1>
            <p className="mt-1 text-sm text-muted">
              {passed
                ? "You earned a verified badge for your profile."
                : `You need ${assessment.passScore}% to pass. Review the notes below and try again in seven days.`}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card>
              <Card.Header>
                <Card.Title className="text-base">What you got right</Card.Title>
              </Card.Header>
              <Card.Body>
                <ul className="space-y-2">
                  {assessment.strengths.map((s, i) => (
                    <li key={i} className="flex gap-2 text-sm text-ink-2">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-success" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                <Card.Title className="text-base">What to improve</Card.Title>
              </Card.Header>
              <Card.Body>
                <ul className="space-y-2">
                  {assessment.improvements.map((s, i) => (
                    <li key={i} className="flex gap-2 text-sm text-ink-2">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-warning" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {passed &&
              (badgeAdded ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                  <BadgeCheck strokeWidth={1.75} className="size-4" />
                  Badge added to your profile
                </span>
              ) : (
                <Button
                  onClick={() => {
                    setBadgeAdded(true);
                    toast({
                      title: "Badge added",
                      description: `Your ${assessment.title} badge now appears on your profile.`,
                      variant: "success",
                    });
                  }}
                  data-testid="skills-add-badge"
                >
                  Add badge to my profile
                </Button>
              ))}
            <Button variant="ghost" onClick={() => router.push("/skills")}>
              {passed ? "Retake in 7 days" : "Back to assessments"}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------ Taking view ----------------------------- */
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      {/* Dedicated top bar */}
      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-paper/95 px-4 backdrop-blur-[8px] md:px-6">
        <h1 className="truncate text-base font-semibold text-ink">
          {assessment.title}
        </h1>
        <div
          className={cn(
            "ml-auto inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-sm font-medium tabular-nums transition-colors duration-fast",
            lowTime ? "text-warning" : "text-ink",
          )}
          aria-label={`Time remaining ${formatClock(remaining)}`}
        >
          <Clock strokeWidth={1.75} className="size-4" aria-hidden />
          {formatClock(remaining)}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExitOpen(true)}
          data-testid="skills-exit"
        >
          Exit
        </Button>
      </header>

      <main className="mx-auto w-full max-w-reading flex-1 px-4 py-10 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="text-xs uppercase tracking-widest text-muted">
              Question {index + 1} of {questions.length}
            </p>
            <h2 className="mt-3 text-xl font-semibold text-ink">
              {question.prompt}
            </h2>

            <div className="mt-6">
              {question.type === "single" && (
                <RadioGroup
                  value={
                    answers[question.id] != null
                      ? String(answers[question.id])
                      : undefined
                  }
                  onValueChange={(v) => setAnswer(Number(v))}
                  className="gap-2"
                >
                  {question.options.map((opt, i) => (
                    <label
                      key={i}
                      className="flex cursor-pointer items-center gap-3 rounded-md border border-border px-4 py-3 transition-colors duration-fast hover:bg-surface-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink"
                    >
                      <RadioGroupItem value={String(i)} />
                      <span className="text-sm text-ink-2">{opt}</span>
                    </label>
                  ))}
                </RadioGroup>
              )}

              {question.type === "multi" && (
                <div className="grid gap-2">
                  {question.options.map((opt, i) => {
                    const checked = (
                      (answers[question.id] as number[] | undefined) ?? []
                    ).includes(i);
                    return (
                      <label
                        key={i}
                        className="flex cursor-pointer items-center gap-3 rounded-md border border-border px-4 py-3 transition-colors duration-fast hover:bg-surface-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink"
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleMulti(i)}
                        />
                        <span className="text-sm text-ink-2">{opt}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              {question.type === "code" && (
                <CodeEditor
                  language={question.language}
                  value={
                    (answers[question.id] as string | undefined) ??
                    question.starter
                  }
                  onChange={(v) => setAnswer(v)}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between border-t border-border-subtle pt-6">
          <Button
            variant="ghost"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            data-testid="skills-prev"
          >
            Previous
          </Button>
          <Button
            onClick={() => (isLast ? submit() : setIndex((i) => i + 1))}
            data-testid="skills-next"
          >
            {isLast ? "Submit" : "Next"}
          </Button>
        </div>
      </main>

      {/* Exit confirmation */}
      <Dialog open={exitOpen} onOpenChange={setExitOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Exit this assessment?</DialogTitle>
            <DialogDescription>
              Your progress will not be saved. You can start again from the
              assessments page whenever you are ready.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Keep going</Button>
            </DialogClose>
            <Button variant="danger" onClick={() => router.push("/skills")}>
              Exit assessment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
