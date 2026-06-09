"use client";

import * as React from "react";
import {
  Plus,
  Trash2,
  ArrowUpRight,
  Video,
  Play,
  FolderOpen,
  Award,
} from "lucide-react";
import {
  Button,
  Input,
  Label,
  EmptyState,
} from "@/components/ui";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import {
  SectionShell,
  EditActions,
  useSavedChip,
} from "./editable-block";
import type { Project, VideoPitch, Certification } from "./data";

/* ------------------------------- Portfolio ------------------------------- */

export function PortfolioSection({
  projects,
  onChange,
}: {
  projects: Project[];
  onChange: (next: Project[]) => void;
}) {
  const [adding, setAdding] = React.useState(false);
  const [draft, setDraft] = React.useState({ title: "", role: "", link: "" });
  const [savedShown, triggerSaved] = useSavedChip();
  const canSave = draft.title.trim().length > 0;

  function save() {
    if (!canSave) return;
    onChange([
      ...projects,
      { id: `proj-${Date.now()}`, ...draft, title: draft.title.trim() },
    ]);
    setDraft({ title: "", role: "", link: "" });
    setAdding(false);
    triggerSaved();
  }
  function remove(id: string) {
    onChange(projects.filter((p) => p.id !== id));
    triggerSaved();
  }

  return (
    <SectionShell
      id="portfolio"
      title="Portfolio"
      savedShown={savedShown}
      actions={
        projects.length > 0 && !adding ? (
          <Button variant="ghost" size="sm" onClick={() => setAdding(true)}>
            <Plus strokeWidth={1.75} />
            Add work
          </Button>
        ) : undefined
      }
    >
      {projects.length === 0 && !adding ? (
        <EmptyState
          icon={FolderOpen}
          title="No work added yet"
          description="Show the projects you're proud of. Add a title, your role, and a link."
          action={
            <Button onClick={() => setAdding(true)}>
              <Plus strokeWidth={1.75} />
              Add a project
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.id}
              className="group relative animate-fade-in overflow-hidden rounded-xl border border-border bg-surface"
            >
              {/* Mocked project image — a flat tile with the project's initial. */}
              <div className="flex aspect-video items-center justify-center bg-surface-2 text-2xl font-semibold text-muted-2">
                {p.title.charAt(0).toUpperCase()}
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-ink">{p.title}</p>
                <p className="text-xs text-muted">{p.role}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 rounded-sm text-xs font-medium text-accent hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    View project
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  </a>
                )}
              </div>
              <button
                type="button"
                aria-label={`Remove ${p.title}`}
                onClick={() => remove(p.id)}
                className="absolute right-2 top-2 inline-flex size-7 items-center justify-center rounded-sm bg-surface/90 text-muted opacity-0 transition-opacity hover:text-danger focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink group-hover:opacity-100"
              >
                <Trash2 className="size-4" strokeWidth={1.75} />
              </button>
            </div>
          ))}
        </div>
      )}

      {adding && (
        <div className="mt-3 animate-fade-up rounded-lg border border-border-subtle border-l-2 border-l-ink p-4">
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="proj-title">Title</Label>
              <Input
                id="proj-title"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-role">Your role</Label>
              <Input
                id="proj-role"
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-link">Link</Label>
              <Input
                id="proj-link"
                type="url"
                placeholder="https://"
                value={draft.link}
                onChange={(e) => setDraft({ ...draft, link: e.target.value })}
              />
            </div>
          </div>
          <EditActions
            onCancel={() => {
              setAdding(false);
              setDraft({ title: "", role: "", link: "" });
            }}
            onSave={save}
            canSave={canSave}
          />
        </div>
      )}
    </SectionShell>
  );
}

/* ------------------------------ Video pitch ------------------------------ */

export function VideoSection({
  video,
  onChange,
}: {
  video: VideoPitch;
  onChange: (next: VideoPitch) => void;
}) {
  const [savedShown, triggerSaved] = useSavedChip();

  function record() {
    // Mocked: a real recorder lands in a later module.
    onChange({ recorded: true, length: "0:52" });
    triggerSaved();
  }

  return (
    <SectionShell id="video" title="Video pitch" savedShown={savedShown}>
      {video.recorded ? (
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="group relative flex aspect-video w-48 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            aria-label="Play video pitch"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-border-strong bg-surface text-ink transition-transform group-hover:scale-[1.02]">
              <Play className="size-4 translate-x-px fill-current" strokeWidth={1.75} />
            </span>
            {video.length && (
              <span className="absolute bottom-1.5 right-1.5 rounded-sm bg-ink/80 px-1.5 py-0.5 text-xs font-medium text-paper">
                {video.length}
              </span>
            )}
          </button>
          <div>
            <p className="text-sm text-ink-2">Your 60-second intro is live on your profile.</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-1 px-0 text-danger hover:bg-transparent hover:text-danger"
              onClick={() => {
                onChange({ recorded: false });
                triggerSaved();
              }}
            >
              Remove video
            </Button>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={Video}
          title="No video pitch yet"
          description="A short intro helps recruiters get a feel for you before the first call."
          action={
            <Button onClick={record}>
              <Video strokeWidth={1.75} />
              Record a 60-second intro
            </Button>
          }
        />
      )}
    </SectionShell>
  );
}

/* ----------------------------- Certifications ---------------------------- */

export function CertificationsSection({
  certifications,
  onChange,
}: {
  certifications: Certification[];
  onChange: (next: Certification[]) => void;
}) {
  const [adding, setAdding] = React.useState(false);
  const [draft, setDraft] = React.useState({ name: "", issuer: "", year: "" });
  const [savedShown, triggerSaved] = useSavedChip();
  const canSave = draft.name.trim().length > 0 && draft.issuer.trim().length > 0;

  function save() {
    if (!canSave) return;
    onChange([
      ...certifications,
      { id: `cert-${Date.now()}`, ...draft, name: draft.name.trim() },
    ]);
    setDraft({ name: "", issuer: "", year: "" });
    setAdding(false);
    triggerSaved();
  }
  function remove(id: string) {
    onChange(certifications.filter((c) => c.id !== id));
    triggerSaved();
  }

  return (
    <SectionShell
      id="certifications"
      title="Certifications"
      savedShown={savedShown}
      actions={
        !adding ? (
          <Button variant="ghost" size="sm" onClick={() => setAdding(true)}>
            <Plus strokeWidth={1.75} />
            Add
          </Button>
        ) : undefined
      }
    >
      {certifications.length === 0 && !adding ? (
        <EmptyState
          icon={Award}
          title="No certifications yet"
          description="Add credentials that back up your skills."
        />
      ) : (
        <ul className="space-y-2">
          {certifications.map((cert) => (
            <li
              key={cert.id}
              className="group flex animate-fade-in items-center gap-3 rounded-lg border border-border-subtle p-3"
            >
              <CompanyLogo name={cert.issuer} size={36} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">{cert.name}</p>
                <p className="text-xs text-muted">
                  {cert.issuer}
                  {cert.year ? ` · ${cert.year}` : ""}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${cert.name}`}
                onClick={() => remove(cert.id)}
                className="inline-flex size-7 items-center justify-center rounded-sm text-muted opacity-0 transition-opacity hover:text-danger focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink group-hover:opacity-100"
              >
                <Trash2 className="size-4" strokeWidth={1.75} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {adding && (
        <div className="mt-3 animate-fade-up rounded-lg border border-border-subtle border-l-2 border-l-ink p-4">
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="cert-name">Name</Label>
              <Input
                id="cert-name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-[1fr_88px] gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="cert-issuer">Issuer</Label>
                <Input
                  id="cert-issuer"
                  value={draft.issuer}
                  onChange={(e) => setDraft({ ...draft, issuer: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cert-year">Year</Label>
                <Input
                  id="cert-year"
                  value={draft.year}
                  placeholder="2025"
                  onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                />
              </div>
            </div>
          </div>
          <EditActions
            onCancel={() => {
              setAdding(false);
              setDraft({ name: "", issuer: "", year: "" });
            }}
            onSave={save}
            canSave={canSave}
          />
        </div>
      )}
    </SectionShell>
  );
}
