"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

/**
 * Inline-editing primitives for the profile (Module 9).
 *
 * The editing pattern, shared by every block:
 *  - Display mode → click to enter edit mode (200ms fade + 4px shift).
 *  - Cancel / Save buttons sit at the bottom-right; a 1px --ink left border
 *    marks the block while editing.
 *  - Esc cancels, Cmd/Ctrl+S saves.
 *  - On save, a "Saved" --success chip fades up in the top-right for 1.5s.
 */

/** Shows a "Saved" chip for 1.5s. Returns the visible flag and a trigger. */
export function useSavedChip(): [boolean, () => void] {
  const [shown, setShown] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const trigger = React.useCallback(() => {
    setShown(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setShown(false), 1500);
  }, []);
  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return [shown, trigger];
}

export function SavedChip({ shown }: { shown: boolean }) {
  return (
    <span
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-xs font-medium text-success transition-all duration-200 ease-ease",
        shown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-1 opacity-0",
      )}
    >
      <Check className="size-3" strokeWidth={2.5} />
      Saved
    </span>
  );
}

/** Wires Esc → cancel and Cmd/Ctrl+S → save while `editing` is true. */
export function useEditKeys(
  editing: boolean,
  save: () => void,
  cancel: () => void,
) {
  React.useEffect(() => {
    if (!editing) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        cancel();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        save();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [editing, save, cancel]);
}

/** Cancel / Save footer used by every editor. */
export function EditActions({
  onCancel,
  onSave,
  canSave = true,
}: {
  onCancel: () => void;
  onSave: () => void;
  canSave?: boolean;
}) {
  return (
    <div className="mt-4 flex justify-end gap-2">
      <Button variant="ghost" size="sm" onClick={onCancel}>
        Cancel
      </Button>
      <Button size="sm" onClick={onSave} disabled={!canSave}>
        Save
      </Button>
    </div>
  );
}

/**
 * A whole-block editable section (used by About): click anywhere in the body to
 * edit. Sections with finer-grained editing (Experience cards, Skills) compose
 * SectionShell + the hooks above directly instead.
 */
export function EditableBlock({
  id,
  title,
  display,
  children,
  canSave = true,
  onStartEdit,
  onSave,
  onCancel,
}: {
  id?: string;
  title: string;
  /** Display-mode content. */
  display: React.ReactNode;
  /** Edit-mode form fields. */
  children: React.ReactNode;
  canSave?: boolean;
  onStartEdit?: () => void;
  onSave?: () => void;
  onCancel?: () => void;
}) {
  const [editing, setEditing] = React.useState(false);
  const [savedShown, triggerSaved] = useSavedChip();

  const start = React.useCallback(() => {
    onStartEdit?.();
    setEditing(true);
  }, [onStartEdit]);
  const cancel = React.useCallback(() => {
    onCancel?.();
    setEditing(false);
  }, [onCancel]);
  const save = React.useCallback(() => {
    if (!canSave) return;
    onSave?.();
    setEditing(false);
    triggerSaved();
  }, [canSave, onSave, triggerSaved]);

  useEditKeys(editing, save, cancel);

  return (
    <SectionShell id={id} title={title} savedShown={savedShown}>
      {editing ? (
        <div className="animate-fade-up border-l-2 border-ink pl-4">
          {children}
          <EditActions onCancel={cancel} onSave={save} canSave={canSave} />
        </div>
      ) : (
        <button
          type="button"
          onClick={start}
          className="block w-full animate-fade-in rounded-md text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
        >
          {display}
        </button>
      )}
    </SectionShell>
  );
}

/** Card shell: titled container with a Saved-chip slot and optional actions. */
export function SectionShell({
  id,
  title,
  savedShown,
  actions,
  children,
}: {
  id?: string;
  title: string;
  savedShown?: boolean;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 rounded-lg border border-border bg-surface"
    >
      <div className="flex items-center justify-between gap-3 px-5 pt-5">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        <div className="flex items-center gap-2">
          {savedShown !== undefined && <SavedChip shown={savedShown} />}
          {actions}
        </div>
      </div>
      <div className="px-5 pb-5 pt-3">{children}</div>
    </section>
  );
}
