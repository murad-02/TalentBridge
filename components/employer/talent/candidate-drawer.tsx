"use client";

import * as React from "react";
import { BadgeCheck, FileText, Send, Video } from "lucide-react";
import {
  Avatar,
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  useToast,
} from "@/components/ui";
import { MatchRing } from "@/components/dashboard/match-ring";
import { cn } from "@/lib/utils";
import { teamNotes, type PipelineCandidate, type TeamNote } from "./data";

type Tab = "profile" | "application" | "notes" | "messages" | "schedule";

const MOCK_SKILLS = [
  { name: "Design systems", verified: true },
  { name: "Figma", verified: true },
  { name: "Prototyping", verified: false },
  { name: "Accessibility", verified: true },
];
const SCHEDULE_DAYS = ["Mon 18", "Tue 19", "Wed 20", "Thu 21", "Fri 22"];
const SCHEDULE_SLOTS = ["9:00", "11:00", "13:30", "15:00"];

export function CandidateDrawer({
  candidate,
  open,
  onOpenChange,
}: {
  candidate: PipelineCandidate | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [tab, setTab] = React.useState<Tab>("profile");

  React.useEffect(() => {
    if (open) setTab("profile");
  }, [open]);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="w-full max-w-full sm:w-[560px] sm:max-w-[560px]">
        {candidate && (
          <>
            <DrawerHeader className="pr-12">
              <div className="flex items-center gap-3">
                <Avatar size="md" name={candidate.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-semibold text-ink">
                    {candidate.name}
                  </p>
                  <p className="truncate text-sm text-muted">
                    {candidate.currentRole} ·{" "}
                    {candidate.confidential
                      ? "Confidential"
                      : candidate.currentCompany}
                  </p>
                </div>
                <MatchRing value={candidate.matchScore} size={40} />
              </div>
            </DrawerHeader>

            <DrawerBody className="pt-0">
              <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
                <TabsList className="sticky top-0 z-10 w-full overflow-x-auto bg-surface">
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="application">Application</TabsTrigger>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                  <TabsTrigger value="messages">Messages</TabsTrigger>
                  <TabsTrigger value="schedule">Schedule</TabsTrigger>
                </TabsList>

                <TabsContent value="profile">
                  <Profile candidate={candidate} />
                </TabsContent>
                <TabsContent value="application">
                  <Application candidate={candidate} />
                </TabsContent>
                <TabsContent value="notes">
                  <Notes candidateId={candidate.id} />
                </TabsContent>
                <TabsContent value="messages">
                  <Messages name={candidate.name} />
                </TabsContent>
                <TabsContent value="schedule">
                  <Schedule />
                </TabsContent>
              </Tabs>
            </DrawerBody>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}

function Profile({ candidate }: { candidate: PipelineCandidate }) {
  return (
    <div className="space-y-5">
      <p className="text-xs uppercase tracking-widest text-muted">
        Read-only profile
      </p>
      <div>
        <p className="mb-2 text-sm font-semibold text-ink">Skills</p>
        <div className="flex flex-wrap gap-2">
          {MOCK_SKILLS.map((s) => (
            <span
              key={s.name}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
                s.verified
                  ? "bg-success-soft text-success"
                  : "border border-border bg-surface text-ink-2",
              )}
            >
              {s.verified && <BadgeCheck strokeWidth={1.75} className="size-3" />}
              {s.name}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-1 text-sm font-semibold text-ink">Summary</p>
        <p className="text-sm leading-relaxed text-ink-2">
          {candidate.currentRole} at {candidate.confidential ? "a confidential employer" : candidate.currentCompany}, focused on shipping accessible, well-tested work. Strong collaborator across design and engineering.
        </p>
      </div>
    </div>
  );
}

function Application({ candidate }: { candidate: PipelineCandidate }) {
  const docs = [
    { label: `${candidate.name} — Resume.pdf`, kind: "Resume", icon: FileText },
    { label: "Cover letter", kind: "Cover letter", icon: FileText },
    { label: "60-second video pitch", kind: "Video", icon: Video },
  ];
  return (
    <div className="space-y-5">
      <ul className="space-y-2">
        {docs.map((d) => (
          <li key={d.label}>
            <a
              href="#"
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3 transition-[border-color,box-shadow] duration-fast ease-ease hover:border-border-strong hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-2 text-muted">
                <d.icon className="size-4" strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-ink">
                  {d.label}
                </span>
                <span className="block text-xs text-muted">{d.kind}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="rounded-lg border border-border bg-surface-2 p-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-widest text-muted">
          Match analysis for this role
        </p>
        <ul className="space-y-1.5 text-sm text-ink-2">
          <li>Meets 7 of 8 required skills.</li>
          <li>Verified in design systems and accessibility.</li>
          <li>Salary expectation within the posted range.</li>
        </ul>
      </div>
    </div>
  );
}

/** Shared team notes — each shows author avatar, name, timestamp. @mentions
 * trigger a (mocked) notification. */
function Notes({ candidateId }: { candidateId: string }) {
  const { toast } = useToast();
  const [notes, setNotes] = React.useState<TeamNote[]>(teamNotes);
  const [draft, setDraft] = React.useState("");

  React.useEffect(() => {
    setNotes(teamNotes);
    setDraft("");
  }, [candidateId]);

  function send() {
    const body = draft.trim();
    if (!body) return;
    setNotes((prev) => [
      ...prev,
      { id: `n-${Date.now()}`, author: "You", time: "Just now", body },
    ]);
    if (/@\w/.test(body)) {
      toast({ title: "Teammate notified", variant: "success" });
    }
    setDraft("");
  }

  return (
    <div className="space-y-4">
      <ul className="space-y-4">
        {notes.map((n) => (
          <li key={n.id} className="flex gap-3">
            <Avatar size="sm" name={n.author} />
            <div className="min-w-0 flex-1">
              <p className="text-sm">
                <span className="font-medium text-ink">{n.author}</span>{" "}
                <span className="text-xs text-muted">{n.time}</span>
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-ink-2">
                {n.body}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex items-end gap-2">
        <Textarea
          rows={2}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a note. Use @ to mention a teammate."
          aria-label="Add a team note"
        />
        <Button size="md" onClick={send} disabled={!draft.trim()} aria-label="Add note">
          <Send strokeWidth={1.75} />
        </Button>
      </div>
    </div>
  );
}

function Messages({ name }: { name: string }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <p className="max-w-[80%] rounded-lg bg-surface-2 px-4 py-2.5 text-sm text-ink-2">
          Hi {name.split(" ")[0]}, thanks for applying. Do you have time this
          week for a short intro call?
        </p>
      </div>
      <div className="flex gap-3">
        <Avatar size="sm" name={name} />
        <p className="max-w-[80%] text-sm leading-relaxed text-ink-2">
          Yes — Thursday afternoon works well for me. Looking forward to it.
        </p>
      </div>
    </div>
  );
}

function Schedule() {
  const { toast } = useToast();
  const [picked, setPicked] = React.useState<string | null>(null);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted">Times shown in your timezone (PT).</p>
      <div className="grid grid-cols-5 gap-2">
        {SCHEDULE_DAYS.map((day) => (
          <div key={day} className="space-y-2">
            <p className="text-center text-xs font-medium text-muted">{day}</p>
            {SCHEDULE_SLOTS.map((slot) => {
              const id = `${day} ${slot}`;
              const active = picked === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPicked(id)}
                  className={cn(
                    "w-full rounded-sm border px-1 py-1.5 text-xs transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-border bg-surface text-ink-2 hover:border-border-strong hover:bg-surface-2",
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <Button
        className="w-full"
        disabled={!picked}
        onClick={() =>
          toast({
            title: "Interview proposed",
            description: `Sent an invite for ${picked}.`,
            variant: "success",
          })
        }
      >
        Propose {picked ?? "a time"}
      </Button>
    </div>
  );
}
