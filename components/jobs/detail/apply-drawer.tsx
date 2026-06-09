"use client";

import * as React from "react";
import {
  Sparkles,
  Video,
  Circle,
  Square,
  CheckCircle2,
  FileText,
} from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Button,
  Textarea,
  Badge,
} from "@/components/ui";
import { currentUser } from "@/components/dashboard/data";
import { requiredSkills } from "../detail-data";
import type { Job as JobType } from "../data";

/** Mock AI-generated cover letter, streamed in after a short spinner. */
function draftCoverLetter(job: JobType): string {
  return `Dear ${job.company} team,

I was glad to see the ${job.role} role. The work you're doing maps closely to where I've spent the last few years — owning complex product areas end to end and raising the craft bar through a well-tended design system.

I'd bring senior judgment, low-ego collaboration, and a portfolio that favors depth over breadth. I'd welcome the chance to walk through how I'd approach your current problems.

Best,
${currentUser.fullName}`;
}

type RecorderState = "idle" | "recording" | "recorded";

export function ApplyDrawer({
  job,
  open,
  onOpenChange,
  onViewStatus,
}: {
  job: JobType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onViewStatus: () => void;
}) {
  const [tab, setTab] = React.useState("quick");
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  // Custom apply state
  const [coverLetter, setCoverLetter] = React.useState("");
  const [generating, setGenerating] = React.useState(false);
  const [recorder, setRecorder] = React.useState<RecorderState>("idle");
  const [countdown, setCountdown] = React.useState(60);

  const streamRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const recordRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  // Reset everything when the drawer fully closes so a re-open is clean.
  React.useEffect(() => {
    if (open) return;
    const t = setTimeout(() => {
      setTab("quick");
      setSubmitting(false);
      setSubmitted(false);
      setCoverLetter("");
      setGenerating(false);
      setRecorder("idle");
      setCountdown(60);
    }, 250); // after the 240ms slide-out
    return () => clearTimeout(t);
  }, [open]);

  React.useEffect(
    () => () => {
      if (streamRef.current) clearInterval(streamRef.current);
      if (recordRef.current) clearInterval(recordRef.current);
    },
    [],
  );

  const matched = React.useMemo(
    () => requiredSkills(job).filter((s) => s.has).slice(0, 3),
    [job],
  );

  function generate() {
    if (generating) return;
    setGenerating(true);
    setCoverLetter("");
    // 800ms inline spinner, then a smooth character-by-character stream.
    const start = setTimeout(() => {
      const full = draftCoverLetter(job);
      let i = 0;
      streamRef.current = setInterval(() => {
        i += 3;
        setCoverLetter(full.slice(0, i));
        if (i >= full.length) {
          if (streamRef.current) clearInterval(streamRef.current);
          setGenerating(false);
        }
      }, 16);
    }, 800);
    return () => clearTimeout(start);
  }

  function toggleRecord() {
    if (recorder === "recording") {
      if (recordRef.current) clearInterval(recordRef.current);
      setRecorder("recorded");
      return;
    }
    setRecorder("recording");
    setCountdown(60);
    recordRef.current = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          if (recordRef.current) clearInterval(recordRef.current);
          setRecorder("recorded");
          return 0;
        }
        return c - 1;
      });
    }, 1000);
  }

  function submit() {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="w-full max-w-full sm:w-[480px] sm:max-w-[480px]">
        {submitted ? (
          <SuccessView
            job={job}
            matched={matched.map((s) => s.name)}
            onViewStatus={onViewStatus}
            onContinue={() => onOpenChange(false)}
          />
        ) : (
          <>
            <DrawerHeader>
              <DrawerTitle>Apply for this role</DrawerTitle>
              <DrawerDescription>
                {job.role} · {job.company}
              </DrawerDescription>
            </DrawerHeader>

            <DrawerBody>
              <Tabs value={tab} onValueChange={setTab}>
                <TabsList className="w-full">
                  <TabsTrigger value="quick">Quick apply</TabsTrigger>
                  <TabsTrigger value="custom">Custom apply</TabsTrigger>
                </TabsList>

                {/* Quick apply — master resume preview + single submit. */}
                <TabsContent value="quick">
                  <div className="rounded-lg border border-border bg-surface-2 p-4">
                    <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted">
                      <FileText className="size-4" strokeWidth={1.75} />
                      Master resume
                    </div>
                    <p className="text-base font-semibold text-ink">
                      {currentUser.fullName}
                    </p>
                    <p className="text-sm text-muted">
                      Senior Product Designer · {currentUser.email}
                    </p>
                    <div className="mt-3 space-y-1.5 text-sm text-ink-2">
                      <p>· 8 years designing complex product software</p>
                      <p>· Led design systems at two venture-backed teams</p>
                      <p>· Portfolio favors depth over breadth</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted">
                    We&apos;ll send your master resume as-is. Choose Custom apply
                    to tailor a cover letter or add a video pitch.
                  </p>
                </TabsContent>

                {/* Custom apply — tailored cover letter + video pitch. */}
                <TabsContent value="custom" className="space-y-5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="cover-letter"
                        className="text-sm font-medium text-ink"
                      >
                        Cover letter
                      </label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={generate}
                        loading={generating}
                      >
                        <Sparkles strokeWidth={1.75} />
                        Generate with AI
                      </Button>
                    </div>
                    <Textarea
                      id="cover-letter"
                      rows={8}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder="A few lines on why this role, in your own voice."
                    />
                  </div>

                  <div>
                    <p className="mb-1.5 text-sm font-medium text-ink">
                      Video pitch
                    </p>
                    {/* Mock recorder: webcam preview rectangle + record control. */}
                    <div className="relative flex aspect-video items-center justify-center rounded-lg border border-border bg-surface-2">
                      {recorder === "recorded" ? (
                        <div className="flex flex-col items-center gap-1 text-sm text-ink">
                          <CheckCircle2
                            className="size-6 text-success"
                            strokeWidth={1.75}
                          />
                          Pitch recorded
                        </div>
                      ) : (
                        <span className="text-xs text-muted">
                          {recorder === "recording"
                            ? "Recording…"
                            : "Webcam preview"}
                        </span>
                      )}
                      {recorder === "recording" && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-sm bg-ink/80 px-2 py-1 text-xs font-medium text-paper">
                          <span className="size-1.5 rounded-full bg-danger" />
                          0:{String(countdown).padStart(2, "0")}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={toggleRecord}
                        aria-label={
                          recorder === "recording"
                            ? "Stop recording"
                            : "Start recording"
                        }
                        className="inline-flex size-12 items-center justify-center rounded-full border border-border-strong bg-surface text-danger transition-colors duration-fast ease-ease hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        {recorder === "recording" ? (
                          <Square className="size-5 fill-current" strokeWidth={1.75} />
                        ) : (
                          <Circle className="size-6 fill-current" strokeWidth={1.75} />
                        )}
                      </button>
                      <span className="text-xs text-muted">
                        {recorder === "recorded"
                          ? "Re-record to replace your pitch."
                          : "Up to 60 seconds. Records on this device only."}
                      </span>
                      {recorder === "idle" && (
                        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted">
                          <Video className="size-4" strokeWidth={1.75} />
                          Optional
                        </span>
                      )}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </DrawerBody>

            <DrawerFooter>
              <Button
                className="w-full"
                onClick={submit}
                loading={submitting}
              >
                Submit application
              </Button>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}

function SuccessView({
  job,
  matched,
  onViewStatus,
  onContinue,
}: {
  job: JobType;
  matched: string[];
  onViewStatus: () => void;
  onContinue: () => void;
}) {
  return (
    <>
      <DrawerHeader>
        <DrawerTitle>Application submitted</DrawerTitle>
      </DrawerHeader>
      <DrawerBody className="space-y-5">
        <Badge variant="success" className="gap-1.5">
          <CheckCircle2 className="size-3.5" strokeWidth={2} />
          Submitted
        </Badge>

        <p className="text-sm leading-relaxed text-ink-2">
          Your application for <span className="font-semibold text-ink">{job.role}</span> at{" "}
          {job.company} is in. You&apos;ll get an update here as the hiring team
          moves it forward — no ghosting.
        </p>

        <div className="rounded-lg border border-border bg-surface-2 p-4">
          <p className="mb-2 text-sm font-semibold text-ink">
            Your strongest matches with this role
          </p>
          <ul className="space-y-1.5">
            {matched.map((s) => (
              <li key={s} className="flex items-center gap-2 text-sm text-ink-2">
                <CheckCircle2
                  className="size-4 shrink-0 text-success"
                  strokeWidth={1.75}
                />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </DrawerBody>
      <DrawerFooter className="flex-col gap-2 sm:flex-col">
        <Button className="w-full" onClick={onViewStatus}>
          View application status
        </Button>
        <Button variant="ghost" className="w-full" onClick={onContinue}>
          Continue browsing
        </Button>
      </DrawerFooter>
    </>
  );
}
