"use client";

import * as React from "react";
import { FileText, CheckCircle2, Ghost } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Textarea,
  Button,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import { StageChip } from "./stage-chip";
import type { Application } from "./data";

type Tab = "overview" | "timeline" | "notes" | "documents";

export function DetailDrawer({
  app,
  open,
  initialTab = "overview",
  onOpenChange,
  onGhost,
}: {
  app: Application | null;
  open: boolean;
  initialTab?: Tab;
  onOpenChange: (open: boolean) => void;
  onGhost: (app: Application) => void;
}) {
  const [tab, setTab] = React.useState<Tab>(initialTab);

  // Sync the starting tab each time the drawer is opened (e.g. "Add note").
  React.useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="w-full max-w-full sm:w-[520px] sm:max-w-[520px]">
        {app && (
          <>
            <DrawerHeader className="pr-12">
              <div className="flex items-center gap-3">
                <CompanyLogo name={app.company} size={40} />
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-ink">
                    {app.role}
                  </p>
                  <p className="truncate text-sm text-muted">{app.company}</p>
                </div>
                <StageChip stage={app.stage} className="ml-auto" animateChange />
              </div>
            </DrawerHeader>

            <DrawerBody className="pt-0">
              <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
                <TabsList className="sticky top-0 z-10 w-full bg-surface">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                  <Overview app={app} onGhost={onGhost} />
                </TabsContent>
                <TabsContent value="timeline">
                  <Timeline app={app} />
                </TabsContent>
                <TabsContent value="notes">
                  <Notes appId={app.id} />
                </TabsContent>
                <TabsContent value="documents">
                  <Documents app={app} />
                </TabsContent>
              </Tabs>
            </DrawerBody>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-sm text-muted">{label}</dt>
      <dd className="text-right text-sm text-ink-2">{value}</dd>
    </div>
  );
}

function Overview({
  app,
  onGhost,
}: {
  app: Application;
  onGhost: (app: Application) => void;
}) {
  return (
    <div>
      <dl className="divide-y divide-border-subtle">
        <Row label="Applied" value={app.appliedDate} />
        <Row
          label="Recruiter"
          value={
            app.recruiter ? (
              <span className="flex flex-col items-end">
                <span className="text-ink">{app.recruiter.name}</span>
                <a
                  href={`mailto:${app.recruiter.email}`}
                  className="text-accent hover:text-accent-hover"
                >
                  {app.recruiter.email}
                </a>
              </span>
            ) : (
              <span className="text-muted-2">Not shared yet</span>
            )
          }
        />
        <Row label="Expected response" value={app.expectedResponse} />
      </dl>

      <div className="mt-4 rounded-lg border border-border bg-surface-2 p-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-widest text-muted">
          Suggested next step
        </p>
        <p className="text-sm leading-relaxed text-ink-2">{app.nextStep}</p>
      </div>

      {app.isFinalRound && app.stage !== "Closed" && (
        <Button
          variant="ghost"
          className="mt-4 w-full justify-start text-danger hover:bg-danger-soft hover:text-danger"
          onClick={() => onGhost(app)}
        >
          <Ghost strokeWidth={1.75} />
          Mark as ghosted
        </Button>
      )}
    </div>
  );
}

function Timeline({ app }: { app: Application }) {
  return (
    <ol className="relative">
      {app.timeline.map((event, i) => {
        const last = i === app.timeline.length - 1;
        return (
          <li key={event.id} className="relative flex gap-4 pb-6 last:pb-0">
            {/* Node + connecting line */}
            <div className="relative flex flex-col items-center">
              <span className="mt-1 size-2 shrink-0 rounded-full bg-ink" />
              {!last && (
                <span className="mt-1 w-px flex-1 bg-border" aria-hidden />
              )}
            </div>
            <div className="-mt-0.5 min-w-0 flex-1">
              <p className="text-xs text-muted">{event.date}</p>
              <p className="text-sm font-medium text-ink">{event.title}</p>
              {event.body && (
                <p className="mt-0.5 text-sm text-muted">{event.body}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Private notes pad. Auto-saves: 500ms after the user stops typing, a "Saved"
 * --success chip appears for ~1s (mocked — nothing is persisted across reloads).
 */
function Notes({ appId }: { appId: string }) {
  const [value, setValue] = React.useState("");
  const [savedShown, setSavedShown] = React.useState(false);
  const idleTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const dirty = React.useRef(false);

  // Reset when switching to a different application.
  React.useEffect(() => {
    setValue("");
    dirty.current = false;
  }, [appId]);

  React.useEffect(
    () => () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    },
    [],
  );

  function handleChange(next: string) {
    setValue(next);
    dirty.current = true;
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      if (!dirty.current) return;
      dirty.current = false;
      setSavedShown(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setSavedShown(false), 1000);
    }, 500);
  }

  return (
    <div>
      <div className="mb-2 flex h-5 items-center justify-between">
        <label htmlFor="app-note" className="text-sm font-medium text-ink">
          Private notes
        </label>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-xs font-medium text-success transition-opacity duration-fast",
            savedShown ? "opacity-100" : "opacity-0",
          )}
          aria-live="polite"
        >
          <CheckCircle2 className="size-3" strokeWidth={2} />
          Saved
        </span>
      </div>
      <Textarea
        id="app-note"
        rows={8}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Notes only you can see — interviewer names, questions to ask, follow-up dates."
      />
    </div>
  );
}

function Documents({ app }: { app: Application }) {
  const docs = [
    { label: app.resumeVersion, kind: "Resume" },
    ...(app.coverLetter ? [{ label: app.coverLetter, kind: "Cover letter" }] : []),
  ];
  return (
    <ul className="space-y-2">
      {docs.map((doc) => (
        <li key={doc.label}>
          <a
            href="#"
            className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3 transition-[border-color,box-shadow] duration-fast ease-ease hover:border-border-strong hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-2 text-muted">
              <FileText className="size-4" strokeWidth={1.75} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-ink">
                {doc.label}
              </span>
              <span className="block text-xs text-muted">
                {doc.kind} used for this application
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
