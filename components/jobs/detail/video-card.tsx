"use client";

import * as React from "react";
import { Play, Pause } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui";
import type { DayInLifeVideo } from "../detail-data";

/**
 * A "day in the life" testimonial (Module 7). The card shows a static first
 * frame with a play overlay — NO autoplay, even muted (strict constraint).
 * Clicking opens a modal player (mocked: a play/pause control over a flat
 * surface, no real media). Esc + focus trapping come from the Dialog.
 */
export function VideoCard({ video }: { video: DayInLifeVideo }) {
  const [open, setOpen] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setPlaying(false);
          setOpen(true);
        }}
        className="group flex w-full flex-col overflow-hidden rounded-xl border border-border bg-surface text-left transition-[border-color,box-shadow] duration-fast ease-ease hover:border-border-strong hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        {/* Static first frame (flat surface — no gradient, no autoplay). */}
        <div className="relative flex aspect-video items-center justify-center bg-surface-2">
          <span className="inline-flex size-12 items-center justify-center rounded-full border border-border-strong bg-surface text-ink transition-transform duration-fast ease-ease group-hover:scale-[1.02]">
            <Play className="size-5 translate-x-px fill-current" strokeWidth={1.75} />
          </span>
          <span className="absolute bottom-2 right-2 rounded-sm bg-ink/80 px-1.5 py-0.5 text-xs font-medium text-paper">
            {video.length}
          </span>
        </div>
        <div className="px-4 py-3">
          <p className="text-sm font-semibold text-ink">{video.name}</p>
          <p className="text-xs text-muted">{video.role}</p>
        </div>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogTitle>
            {video.name} — {video.role}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Employee testimonial video player
          </DialogDescription>
          <div className="relative flex aspect-video items-center justify-center rounded-lg bg-ink">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause" : "Play"}
              className="inline-flex size-16 items-center justify-center rounded-full border border-paper/30 bg-paper/10 text-paper transition-colors duration-fast ease-ease hover:bg-paper/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper"
            >
              {playing ? (
                <Pause className="size-6 fill-current" strokeWidth={1.75} />
              ) : (
                <Play className="size-6 translate-x-px fill-current" strokeWidth={1.75} />
              )}
            </button>
            <span className="absolute bottom-3 left-4 text-xs text-paper/70">
              {playing ? "Playing" : "Paused"} · {video.length}
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
