"use client";

import * as React from "react";
import { ChevronDown, Trash2 } from "lucide-react";
import {
  Card,
  Checkbox,
  Input,
  Label,
  Textarea,
} from "@/components/ui";
import type { Experience } from "./types";
import { cn } from "@/lib/utils";

/**
 * Module 4 — a single role block (Step 4). Collapsible via the chevron header.
 * The "I currently work here" checkbox disables the end-date field.
 */
export function ExperienceBlock({
  experience,
  index,
  defaultOpen,
  onChange,
  onRemove,
}: {
  experience: Experience;
  index: number;
  defaultOpen?: boolean;
  onChange: (patch: Partial<Experience>) => void;
  onRemove?: () => void;
}) {
  const [open, setOpen] = React.useState(defaultOpen ?? true);
  const bodyId = `exp-${experience.id}`;

  const summaryLine =
    experience.title || experience.company
      ? [experience.title, experience.company].filter(Boolean).join(" · ")
      : `Role ${index + 1}`;

  return (
    <Card>
      <div className="flex items-center justify-between px-5 py-3.5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={bodyId}
          className="flex flex-1 items-center gap-2 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <ChevronDown
            className={cn(
              "size-4 text-muted transition-transform duration-fast",
              open ? "rotate-0" : "-rotate-90",
            )}
            strokeWidth={1.75}
          />
          <span className="text-sm font-medium text-ink">{summaryLine}</span>
        </button>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove role"
            className="inline-flex size-8 items-center justify-center rounded-sm text-muted transition-colors hover:bg-surface-2 hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Trash2 className="size-4" strokeWidth={1.75} />
          </button>
        )}
      </div>

      {open && (
        <div
          id={bodyId}
          className="space-y-4 border-t border-border-subtle px-5 py-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor={`${bodyId}-company`}>Company</Label>
              <Input
                id={`${bodyId}-company`}
                value={experience.company}
                onChange={(e) => onChange({ company: e.target.value })}
                placeholder="Acme Inc."
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${bodyId}-title`}>Role title</Label>
              <Input
                id={`${bodyId}-title`}
                value={experience.title}
                onChange={(e) => onChange({ title: e.target.value })}
                placeholder="Senior Engineer"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${bodyId}-start`}>Start date</Label>
              <Input
                id={`${bodyId}-start`}
                type="month"
                value={experience.start}
                onChange={(e) => onChange({ start: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${bodyId}-end`}>End date</Label>
              <Input
                id={`${bodyId}-end`}
                type="month"
                value={experience.end}
                disabled={experience.current}
                onChange={(e) => onChange({ end: e.target.value })}
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-ink-2">
            <Checkbox
              checked={experience.current}
              onCheckedChange={(checked) =>
                onChange({ current: checked === true, end: "" })
              }
            />
            I currently work here
          </label>

          <div className="space-y-1.5">
            <Label htmlFor={`${bodyId}-summary`}>What you did</Label>
            <Textarea
              id={`${bodyId}-summary`}
              rows={4}
              value={experience.summary}
              onChange={(e) => onChange({ summary: e.target.value })}
              placeholder="One short paragraph about your impact in this role."
            />
          </div>
        </div>
      )}
    </Card>
  );
}
