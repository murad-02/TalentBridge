"use client";

import * as React from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button, Input, Label, Textarea, Checkbox } from "@/components/ui";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import {
  SectionShell,
  SavedChip,
  EditActions,
  useSavedChip,
  useEditKeys,
} from "./editable-block";
import type { Entry } from "./data";

let counter = 0;
function blankEntry(): Entry {
  counter += 1;
  return {
    id: `new-${Date.now()}-${counter}`,
    title: "",
    org: "",
    start: "",
    end: "",
    description: "",
  };
}

/**
 * Experience and Education share one block (spec: "same pattern as Experience").
 * Each entry is a card with an edit icon on hover; a "+ Add" ghost button at the
 * bottom appends a new card already in edit mode.
 */
export function EntrySection({
  id,
  title,
  entries,
  onChange,
  titleLabel,
  orgLabel,
  currentLabel,
  addLabel,
}: {
  id: string;
  title: string;
  entries: Entry[];
  onChange: (next: Entry[]) => void;
  titleLabel: string;
  orgLabel: string;
  currentLabel: string;
  addLabel: string;
}) {
  const [adding, setAdding] = React.useState<Entry | null>(null);

  return (
    <SectionShell id={id} title={title}>
      <div className="space-y-3">
        {entries.map((entry) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            titleLabel={titleLabel}
            orgLabel={orgLabel}
            currentLabel={currentLabel}
            onSave={(updated) =>
              onChange(entries.map((e) => (e.id === updated.id ? updated : e)))
            }
            onRemove={(removeId) =>
              onChange(entries.filter((e) => e.id !== removeId))
            }
          />
        ))}

        {adding && (
          <div className="animate-fade-up rounded-lg border border-border-subtle border-l-2 border-l-ink p-4">
            <EntryEditor
              draft={adding}
              onChange={setAdding}
              titleLabel={titleLabel}
              orgLabel={orgLabel}
              currentLabel={currentLabel}
            />
            <EditActions
              onCancel={() => setAdding(null)}
              onSave={() => {
                onChange([...entries, adding]);
                setAdding(null);
              }}
              canSave={adding.title.trim().length > 0 && adding.org.trim().length > 0}
            />
          </div>
        )}

        {!adding && (
          <Button
            variant="ghost"
            size="sm"
            className="justify-start"
            onClick={() => setAdding(blankEntry())}
          >
            <Plus strokeWidth={1.75} />
            Add {addLabel}
          </Button>
        )}
      </div>
    </SectionShell>
  );
}

function EntryCard({
  entry,
  titleLabel,
  orgLabel,
  currentLabel,
  onSave,
  onRemove,
}: {
  entry: Entry;
  titleLabel: string;
  orgLabel: string;
  currentLabel: string;
  onSave: (entry: Entry) => void;
  onRemove: (id: string) => void;
}) {
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(entry);
  const [savedShown, triggerSaved] = useSavedChip();
  const canSave = draft.title.trim().length > 0 && draft.org.trim().length > 0;

  const save = React.useCallback(() => {
    if (!canSave) return;
    onSave(draft);
    setEditing(false);
    triggerSaved();
  }, [canSave, draft, onSave, triggerSaved]);
  const cancel = React.useCallback(() => {
    setDraft(entry);
    setEditing(false);
  }, [entry]);
  useEditKeys(editing, save, cancel);

  if (editing) {
    return (
      <div className="animate-fade-up rounded-lg border border-border-subtle border-l-2 border-l-ink p-4">
        <EntryEditor
          draft={draft}
          onChange={setDraft}
          titleLabel={titleLabel}
          orgLabel={orgLabel}
          currentLabel={currentLabel}
        />
        <div className="mt-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            className="text-danger hover:bg-danger-soft hover:text-danger"
            onClick={() => onRemove(entry.id)}
          >
            <Trash2 strokeWidth={1.75} />
            Remove
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={cancel}>
              Cancel
            </Button>
            <Button size="sm" onClick={save} disabled={!canSave}>
              Save
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative animate-fade-in rounded-lg border border-border-subtle p-4">
      <div className="absolute right-2 top-2 flex items-center gap-2">
        <SavedChip shown={savedShown} />
        <button
          type="button"
          aria-label={`Edit ${entry.title}`}
          onClick={() => {
            setDraft(entry);
            setEditing(true);
          }}
          className="inline-flex size-7 items-center justify-center rounded-sm text-muted opacity-0 transition-opacity hover:bg-surface-2 hover:text-ink focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink group-hover:opacity-100"
        >
          <Pencil className="size-4" strokeWidth={1.75} />
        </button>
      </div>

      <div className="flex items-start gap-3 pr-8">
        <CompanyLogo name={entry.org} size={40} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink">{entry.title}</p>
          <p className="text-sm text-muted">{entry.org}</p>
          <p className="mt-0.5 text-xs text-muted-2">
            {entry.start} – {entry.current ? "Present" : entry.end}
          </p>
          {entry.description && (
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              {entry.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function EntryEditor({
  draft,
  onChange,
  titleLabel,
  orgLabel,
  currentLabel,
}: {
  draft: Entry;
  onChange: (entry: Entry) => void;
  titleLabel: string;
  orgLabel: string;
  currentLabel: string;
}) {
  const set = (patch: Partial<Entry>) => onChange({ ...draft, ...patch });
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <Label htmlFor={`${draft.id}-title`}>{titleLabel}</Label>
        <Input
          id={`${draft.id}-title`}
          value={draft.title}
          onChange={(e) => set({ title: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${draft.id}-org`}>{orgLabel}</Label>
        <Input
          id={`${draft.id}-org`}
          value={draft.org}
          onChange={(e) => set({ org: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor={`${draft.id}-start`}>Start</Label>
          <Input
            id={`${draft.id}-start`}
            value={draft.start}
            placeholder="2022"
            onChange={(e) => set({ start: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${draft.id}-end`}>End</Label>
          <Input
            id={`${draft.id}-end`}
            value={draft.current ? "Present" : draft.end}
            placeholder="2024"
            disabled={draft.current}
            onChange={(e) => set({ end: e.target.value })}
          />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm text-ink-2">
        <Checkbox
          checked={draft.current ?? false}
          onCheckedChange={(v) =>
            set({ current: v === true, end: v === true ? "" : draft.end })
          }
        />
        {currentLabel}
      </label>
      <div className="space-y-1.5">
        <Label htmlFor={`${draft.id}-desc`}>Description</Label>
        <Textarea
          id={`${draft.id}-desc`}
          rows={3}
          value={draft.description}
          onChange={(e) => set({ description: e.target.value })}
        />
      </div>
    </div>
  );
}
