"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Module 3 — 6-segment OTP input. Each box is 48×56px. Focus auto-advances on
 * input and the onComplete callback fires when all six digits are present
 * (enabling auto-submit). Supports paste and backspace navigation.
 */
export function OtpInput({
  length = 6,
  onComplete,
  disabled,
  invalid,
}: {
  length?: number;
  onComplete?: (code: string) => void;
  disabled?: boolean;
  invalid?: boolean;
}) {
  const [values, setValues] = React.useState<string[]>(
    Array(length).fill(""),
  );
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);

  const emit = (next: string[]) => {
    const code = next.join("");
    if (code.length === length && !next.includes("")) {
      onComplete?.(code);
    }
  };

  const setAt = (index: number, char: string) => {
    setValues((prev) => {
      const next = [...prev];
      next[index] = char;
      emit(next);
      return next;
    });
  };

  const handleChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const raw = e.target.value.replace(/\D/g, "");
    if (!raw) {
      setAt(index, "");
      return;
    }
    // If multiple chars arrive (e.g. quick typing), distribute them.
    const chars = raw.split("");
    setValues((prev) => {
      const next = [...prev];
      let cursor = index;
      for (const c of chars) {
        if (cursor >= length) break;
        next[cursor] = c;
        cursor++;
      }
      emit(next);
      const focusIndex = Math.min(cursor, length - 1);
      refs.current[focusIndex]?.focus();
      return next;
    });
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      if (values[index]) {
        setAt(index, "");
      } else if (index > 0) {
        refs.current[index - 1]?.focus();
        setAt(index - 1, "");
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      refs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    const next = Array(length).fill("");
    pasted.split("").forEach((c, i) => (next[i] = c));
    setValues(next);
    emit(next);
    const focusIndex = Math.min(pasted.length, length - 1);
    refs.current[focusIndex]?.focus();
  };

  return (
    <div className="flex gap-2" onPaste={handlePaste}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={1}
          value={values[i]}
          disabled={disabled}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={invalid || undefined}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          className={cn(
            "h-14 w-12 rounded-lg border bg-surface text-center text-xl font-semibold text-ink transition-colors duration-fast ease-ease",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
            "disabled:cursor-not-allowed disabled:opacity-60",
            invalid
              ? "border-danger focus-visible:ring-danger"
              : "border-border-strong hover:border-ink/40",
          )}
        />
      ))}
    </div>
  );
}
