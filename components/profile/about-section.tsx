"use client";

import * as React from "react";
import { Textarea } from "@/components/ui";
import { cn } from "@/lib/utils";
import { EditableBlock } from "./editable-block";

const MAX = 600;

export function AboutSection({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const [draft, setDraft] = React.useState(value);
  const over = draft.length > MAX;
  const canSave = draft.trim().length > 0 && !over;

  return (
    <EditableBlock
      id="about"
      title="About"
      canSave={canSave}
      onStartEdit={() => setDraft(value)}
      onSave={() => onChange(draft.trim())}
      onCancel={() => setDraft(value)}
      display={
        value ? (
          <p className="whitespace-pre-line text-sm leading-relaxed text-ink-2">
            {value}
          </p>
        ) : (
          <p className="text-sm text-muted-2">
            Add a short summary — how you&apos;d introduce yourself professionally.
          </p>
        )
      }
    >
      <Textarea
        value={draft}
        rows={5}
        onChange={(e) => setDraft(e.target.value)}
        invalid={over}
        aria-label="About"
      />
      <p
        className={cn(
          "mt-1.5 text-right text-xs",
          over ? "text-danger" : "text-muted",
        )}
      >
        {draft.length} / {MAX}
      </p>
    </EditableBlock>
  );
}
