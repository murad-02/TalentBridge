"use client";

import * as React from "react";
import {
  Slider,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui";
import {
  SALARY_MIN,
  SALARY_MAX,
  SALARY_STEP,
  CURRENCIES,
  CURRENCY_SYMBOL,
  type Currency,
} from "./data";

/**
 * Salary filter (Module 6) — dual-handle range slider with a currency selector
 * and a live numeric display. Values are in thousands.
 */
export function SalaryRange({
  value,
  currency,
  onValueChange,
  onCurrencyChange,
}: {
  value: [number, number];
  currency: Currency;
  onValueChange: (next: [number, number]) => void;
  onCurrencyChange: (c: Currency) => void;
}) {
  const sym = CURRENCY_SYMBOL[currency];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-ink">
          {sym}
          {value[0]}k – {sym}
          {value[1]}k
          {value[1] === SALARY_MAX ? "+" : ""}
        </span>
        <Select
          value={currency}
          onValueChange={(v) => onCurrencyChange(v as Currency)}
        >
          <SelectTrigger className="h-8 w-[88px] text-sm" aria-label="Currency">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CURRENCIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Slider
        value={value}
        min={SALARY_MIN}
        max={SALARY_MAX}
        step={SALARY_STEP}
        minStepsBetweenThumbs={1}
        onValueChange={(v) => onValueChange([v[0], v[1]] as [number, number])}
        aria-label="Salary range"
        className="py-1"
      />
    </div>
  );
}
