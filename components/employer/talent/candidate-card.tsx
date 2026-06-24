"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Bookmark, MessageSquare, Send, User } from "lucide-react";
import { Avatar, Button, Chip } from "@/components/ui";
import { MatchRing } from "@/components/dashboard/match-ring";
import { cn } from "@/lib/utils";
import type { Candidate } from "./data";

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

/**
 * Candidate result card (Module 14). One row per candidate. In blind-screening
 * mode the name, photo, and university are hidden and the identity block
 * cross-fades over 240ms; only skills, summary, badges, salary, and activity
 * remain. Action buttons reveal on hover.
 */
export function CandidateCard({
  candidate,
  blind,
  selectedRole,
  onInvite,
}: {
  candidate: Candidate;
  blind: boolean;
  selectedRole: string | null;
  onInvite: (candidate: Candidate) => void;
}) {
  const anonId = `#${candidate.id.replace(/\D/g, "").padStart(4, "0")}`;
  const topVerified = candidate.skills
    .filter((s) => s.verified)
    .slice(0, 3);

  return (
    <div className="group relative flex items-start gap-4 border-b border-border px-1 py-4 transition-colors duration-fast hover:bg-surface-2">
      {/* Identity (cross-fades when blind toggles) */}
      <AnimatePresence mode="wait" initial={false}>
        {blind ? (
          <motion.span
            key="blind-avatar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-2 text-muted-2"
            aria-hidden
          >
            <User strokeWidth={1.75} className="size-5" />
          </motion.span>
        ) : (
          <motion.span
            key="real-avatar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <Avatar size="md" name={candidate.name} />
          </motion.span>
        )}
      </AnimatePresence>

      <div className="min-w-0 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={blind ? "blind-name" : "real-name"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="text-sm font-semibold text-ink"
          >
            {blind ? `Candidate ${anonId}` : candidate.name}
          </motion.p>
        </AnimatePresence>

        <p className="truncate text-sm text-muted">{candidate.headline}</p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Chip className="text-xs">{candidate.workStyle}</Chip>
          {!blind && (
            <span className="text-xs text-muted">{candidate.location}</span>
          )}
          {topVerified.map((s) => (
            <span
              key={s.name}
              className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-xs font-medium text-success"
            >
              <BadgeCheck strokeWidth={1.75} className="size-3" />
              {s.name}
            </span>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <span>Expects {usd(candidate.expectedSalary)}</span>
          <span>·</span>
          <span>Active {candidate.lastActive}</span>
          <span>·</span>
          <span>{candidate.availability}</span>
        </div>

        {/* Actions — reveal on hover (always visible on touch via focus-within) */}
        <div className="mt-3 flex flex-wrap items-center gap-2 opacity-0 transition-opacity duration-fast group-hover:opacity-100 group-focus-within:opacity-100">
          <Button variant="ghost" size="sm" className="px-2">
            <Bookmark strokeWidth={1.75} />
            Save
          </Button>
          <Button variant="ghost" size="sm" className="px-2">
            <MessageSquare strokeWidth={1.75} />
            Message
          </Button>
          {selectedRole && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onInvite(candidate)}
              data-testid={`candidate-invite-${candidate.id}`}
            >
              <Send strokeWidth={1.75} />
              Invite to apply
            </Button>
          )}
        </div>
      </div>

      {/* Match ring — only when matching against a selected role */}
      {selectedRole && (
        <div className="flex shrink-0 flex-col items-center">
          <MatchRing value={candidate.matchScore} size={44} />
        </div>
      )}
    </div>
  );
}
