import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * CompanyLogo — a small square mark for application rows and job cards
 * (Module 5). Square with a 4px radius per the spec (logos are not circular
 * avatars). Falls back to the company initial on a neutral surface. Real logo
 * art would be wired through `src` later; until then the initial reads cleanly.
 */
export interface CompanyLogoProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  src?: string;
  size?: number;
}

export function CompanyLogo({
  name,
  src,
  size = 32,
  className,
  style,
  ...props
}: CompanyLogoProps) {
  const initial = name.trim().charAt(0).toUpperCase();
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-sm border border-border bg-surface-2 font-semibold text-ink-2",
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4), ...style }}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${name} logo`} className="size-full object-cover" />
      ) : (
        <span aria-hidden>{initial}</span>
      )}
    </div>
  );
}
