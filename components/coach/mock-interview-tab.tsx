"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Camera, ChevronDown, Clock } from "lucide-react";
import {
  Button,
  Card,
  Chip,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  interviewRoles,
  interviewStyles,
  interviewDurations,
  mockQuestions,
  mockReport,
} from "./data";

type Phase = "setup" | "interview" | "report";

function formatClock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function MockInterviewTab() {
  const [phase, setPhase] = React.useState<Phase>("setup");
  const [role, setRole] = React.useState(interviewRoles[0]);
  const [style, setStyle] = React.useState(interviewStyles[0]);
  const [duration, setDuration] = React.useState(interviewDurations[1]);
  const [video, setVideo] = React.useState(false);

  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [remaining, setRemaining] = React.useState(duration * 60);

  // Countdown during the interview.
  React.useEffect(() => {
    if (phase !== "interview") return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  function start() {
    setQuestionIndex(0);
    setRemaining(duration * 60);
    setPhase("interview");
  }

  function nextQuestion() {
    if (questionIndex < mockQuestions.length - 1) {
      setQuestionIndex((i) => i + 1);
    } else {
      setPhase("report");
    }
  }

  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-reading">
        <Card>
          <Card.Header>
            <Card.Title>Set up your mock interview</Card.Title>
            <Card.Description>
              Pick a role and style. The coach will ask one question at a time
              and give you a scored report at the end.
            </Card.Description>
          </Card.Header>
          <Card.Body className="space-y-6">
            <SetupField label="Role type">
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger data-testid="coach-interview-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {interviewRoles.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SetupField>

            <SetupField label="Interview style">
              <div className="flex flex-wrap gap-2">
                {interviewStyles.map((s) => (
                  <Chip
                    key={s}
                    asChild
                    interactive
                    selected={style === s}
                    className="cursor-pointer"
                  >
                    <button type="button" onClick={() => setStyle(s)}>
                      {s}
                    </button>
                  </Chip>
                ))}
              </div>
            </SetupField>

            <SetupField label="Duration">
              <div className="flex flex-wrap gap-2">
                {interviewDurations.map((d) => (
                  <Chip
                    key={d}
                    asChild
                    interactive
                    selected={duration === d}
                    className="cursor-pointer"
                  >
                    <button type="button" onClick={() => setDuration(d)}>
                      {d} min
                    </button>
                  </Chip>
                ))}
              </div>
            </SetupField>

            <div className="flex items-center justify-between border-t border-border-subtle pt-5">
              <div>
                <p className="text-sm font-medium text-ink">Enable video</p>
                <p className="text-xs text-muted">
                  Show a webcam preview while you answer.
                </p>
              </div>
              <Switch
                checked={video}
                onCheckedChange={setVideo}
                aria-label="Enable video"
              />
            </div>
          </Card.Body>
          <Card.Footer className="justify-end">
            <Button onClick={start} data-testid="coach-interview-start">
              Start interview
            </Button>
          </Card.Footer>
        </Card>
      </div>
    );
  }

  if (phase === "interview") {
    const lowTime = remaining <= 60;
    return (
      <div>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted">
            <span className="font-medium text-ink">{role}</span>
            <span aria-hidden>·</span>
            <span>{style}</span>
          </div>
          <div
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-sm font-medium tabular-nums transition-colors duration-fast",
              lowTime ? "text-warning" : "text-ink",
            )}
          >
            <Clock strokeWidth={1.75} className="size-4" aria-hidden />
            {formatClock(remaining)}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              Question {questionIndex + 1} of {mockQuestions.length}
            </p>
            <motion.p
              key={questionIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              className="mt-3 text-xl font-semibold text-ink"
            >
              {mockQuestions[questionIndex]}
            </motion.p>

            <div className="mt-8 flex items-center gap-3">
              <Button
                onClick={nextQuestion}
                data-testid="coach-interview-next"
              >
                {questionIndex < mockQuestions.length - 1
                  ? "Next question"
                  : "Finish & see report"}
              </Button>
              <Button
                variant="ghost"
                onClick={nextQuestion}
                data-testid="coach-interview-skip"
              >
                Skip
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {video && (
              <div className="flex aspect-video items-center justify-center rounded-lg border border-border bg-surface-2 text-muted-2">
                <Camera strokeWidth={1.5} className="size-8" aria-hidden />
              </div>
            )}
            <Card>
              <Card.Body className="space-y-2 py-4">
                <p className="text-xs font-medium uppercase tracking-widest text-muted">
                  Live transcript
                </p>
                <p className="text-sm leading-relaxed text-muted">
                  Your answer is transcribed here as you speak. This is a mock —
                  speech-to-text would run during a real session.
                </p>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // report
  return (
    <div className="mx-auto max-w-reading space-y-6">
      <Card>
        <Card.Body className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              Overall score
            </p>
            <p className="mt-1 text-3xl font-bold tabular-nums text-ink">
              {mockReport.overall}{" "}
              <span className="text-base font-normal text-muted">/ 100</span>
            </p>
          </div>
          <div className="w-full max-w-xs space-y-3">
            {mockReport.subScores.map((s) => (
              <div key={s.label}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-ink-2">{s.label}</span>
                  <span className="tabular-nums text-muted">{s.value}</span>
                </div>
                <Progress value={s.value} />
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>

      <div>
        <h3 className="mb-3 text-base font-semibold text-ink">
          Per-question feedback
        </h3>
        <div className="space-y-2">
          {mockReport.feedback.map((f, i) => (
            <FeedbackRow key={i} feedback={f} />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={() => setPhase("setup")}>Run another mock</Button>
        <Button variant="ghost">Save report</Button>
      </div>
    </div>
  );
}

function SetupField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-ink">{label}</p>
      {children}
    </div>
  );
}

function FeedbackRow({
  feedback,
}: {
  feedback: (typeof mockReport.feedback)[number];
}) {
  const [open, setOpen] = React.useState(false);
  const ratingStyle =
    feedback.rating === "Strong"
      ? "bg-success-soft text-success"
      : feedback.rating === "Needs work"
        ? "bg-warning-soft text-warning"
        : "bg-surface-2 text-ink-2";

  return (
    <Card>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors duration-fast hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      >
        <span
          className={cn(
            "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium",
            ratingStyle,
          )}
        >
          {feedback.rating}
        </span>
        <span className="min-w-0 flex-1 truncate text-sm text-ink-2">
          {feedback.question}
        </span>
        <ChevronDown
          strokeWidth={1.75}
          className={cn(
            "size-4 shrink-0 text-muted transition-transform duration-fast",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>
      {open && (
        <div className="border-t border-border-subtle px-5 py-4 text-sm leading-relaxed text-ink-2">
          {feedback.note}
        </div>
      )}
    </Card>
  );
}
