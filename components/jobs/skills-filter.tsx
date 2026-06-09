"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { Input, Chip } from "@/components/ui";
import { SKILLS } from "@/lib/onboarding-data";
import { cn } from "@/lib/utils";

/**
 * Skills filter (Module 6) — autocomplete over the curated skill list, selected
 * skills shown as removable chips. Mirrors the onboarding skills input pattern
 * but without the minimum-count messaging.
 */
export function SkillsFilter({
  value,
  onChange,
}: {
  value: string[];
  onChange: (skills: string[]) => void;
}) {
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [highlight, setHighlight] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const suggestions = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SKILLS.filter(
      (s) => s.toLowerCase().includes(q) && !value.includes(s),
    ).slice(0, 6);
  }, [query, value]);

  React.useEffect(() => setHighlight(0), [query]);

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const add = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed || value.includes(trimmed)) return;
    onChange([...value, trimmed]);
    setQuery("");
    setOpen(false);
  };

  const remove = (skill: string) => onChange(value.filter((s) => s !== skill));

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (suggestions[highlight]) add(suggestions[highlight]);
    } else if (e.key === "Backspace" && !query && value.length) {
      remove(value[value.length - 1]);
    }
  };

  return (
    <div>
      <div ref={containerRef} className="relative">
        <Input
          value={query}
          placeholder="Add a skill"
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-expanded={open && suggestions.length > 0}
          aria-autocomplete="list"
          aria-label="Search skills"
        />

        {open && suggestions.length > 0 && (
          <ul
            role="listbox"
            className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-lg border border-border bg-surface p-1 shadow-overlay"
          >
            {suggestions.map((skill, i) => (
              <li key={skill}>
                <button
                  type="button"
                  role="option"
                  aria-selected={i === highlight}
                  onMouseEnter={() => setHighlight(i)}
                  onClick={() => add(skill)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-sm px-3 py-2 text-left text-sm text-ink-2 transition-colors",
                    i === highlight ? "bg-surface-2 text-ink" : "",
                  )}
                >
                  {skill}
                  <Plus className="size-4 text-muted" strokeWidth={1.75} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {value.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {value.map((skill) => (
            <Chip key={skill} onRemove={() => remove(skill)}>
              {skill}
            </Chip>
          ))}
        </div>
      )}
    </div>
  );
}
