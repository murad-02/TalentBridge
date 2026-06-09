"use client";

import * as React from "react";
import { Chip } from "@/components/ui";

/**
 * A multi-select chip group (Module 6) for Work type and Experience level.
 * Selected chips use the filled --ink treatment from the Chip component.
 */
export function ChipMultiSelect<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  value: T[];
  onChange: (next: T[]) => void;
  label: string;
}) {
  const toggle = (opt: T) =>
    onChange(
      value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt],
    );

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((opt) => {
        const selected = value.includes(opt);
        return (
          <Chip
            key={opt}
            asChild
            interactive
            selected={selected}
          >
            <button
              type="button"
              role="checkbox"
              aria-checked={selected}
              onClick={() => toggle(opt)}
            >
              {opt}
            </button>
          </Chip>
        );
      })}
    </div>
  );
}
