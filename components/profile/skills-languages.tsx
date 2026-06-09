"use client";

import * as React from "react";
import { BadgeCheck, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Chip, Input, Button } from "@/components/ui";
import { SectionShell, useSavedChip } from "./editable-block";
import {
  LANGUAGE_LEVELS,
  type Skill,
  type Language,
  type LanguageLevel,
} from "./data";

/**
 * Skills — chips with an inline "Add skill" input at the end. Verified skills
 * (earned via assessments, Module 11) carry a --success BadgeCheck. Editing is
 * direct (add/remove); each change flashes the "Saved" chip.
 */
export function SkillsSection({
  skills,
  onChange,
}: {
  skills: Skill[];
  onChange: (next: Skill[]) => void;
}) {
  const [value, setValue] = React.useState("");
  const [savedShown, triggerSaved] = useSavedChip();

  function add() {
    const name = value.trim();
    if (!name) return;
    if (skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
      setValue("");
      return;
    }
    onChange([...skills, { name }]);
    setValue("");
    triggerSaved();
  }

  function remove(name: string) {
    onChange(skills.filter((s) => s.name !== name));
    triggerSaved();
  }

  return (
    <SectionShell id="skills" title="Skills" savedShown={savedShown}>
      <div className="flex flex-wrap items-center gap-2">
        {skills.map((skill) => (
          <Chip key={skill.name} onRemove={() => remove(skill.name)}>
            {skill.verified && (
              <BadgeCheck
                className="size-3.5 text-success"
                strokeWidth={1.75}
                aria-label="Verified"
              />
            )}
            {skill.name}
          </Chip>
        ))}

        {/* Inline add input, sized to sit among the chips. */}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border-strong py-0.5 pl-3 pr-1">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                add();
              }
            }}
            placeholder="Add skill"
            aria-label="Add skill"
            className="w-24 bg-transparent text-sm text-ink placeholder:text-muted-2 focus:outline-none"
          />
          <button
            type="button"
            onClick={add}
            aria-label="Add skill"
            className="inline-flex size-5 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Plus className="size-3.5" strokeWidth={2} />
          </button>
        </span>
      </div>
    </SectionShell>
  );
}

/**
 * Languages — chips showing "Name · Level". The add row pairs a name input with
 * a single-select level chip group.
 */
export function LanguagesSection({
  languages,
  onChange,
}: {
  languages: Language[];
  onChange: (next: Language[]) => void;
}) {
  const [name, setName] = React.useState("");
  const [level, setLevel] = React.useState<LanguageLevel>("Fluent");
  const [savedShown, triggerSaved] = useSavedChip();

  function add() {
    const trimmed = name.trim();
    if (!trimmed) return;
    onChange([
      ...languages,
      { id: `lang-${Date.now()}`, name: trimmed, level },
    ]);
    setName("");
    setLevel("Fluent");
    triggerSaved();
  }

  function remove(id: string) {
    onChange(languages.filter((l) => l.id !== id));
    triggerSaved();
  }

  return (
    <SectionShell id="languages" title="Languages" savedShown={savedShown}>
      <div className="flex flex-wrap gap-2">
        {languages.map((lang) => (
          <Chip key={lang.id} onRemove={() => remove(lang.id)}>
            <span className="font-medium text-ink-2">{lang.name}</span>
            <span className="text-muted-2">·</span>
            <span className="text-muted">{lang.level}</span>
          </Chip>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface-2 p-3 sm:flex-row sm:items-center">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder="Add a language"
          aria-label="Language name"
          className="h-9 sm:max-w-44"
        />
        <div className="flex flex-wrap gap-1.5">
          {LANGUAGE_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              aria-pressed={level === lvl}
              className={cn(
                "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-fast ease-ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
                level === lvl
                  ? "border-ink bg-ink text-paper"
                  : "border-border bg-surface text-ink-2 hover:border-border-strong",
              )}
            >
              {lvl}
            </button>
          ))}
        </div>
        <Button
          size="sm"
          variant="secondary"
          className="sm:ml-auto"
          onClick={add}
          disabled={!name.trim()}
        >
          Add
        </Button>
      </div>
    </SectionShell>
  );
}
