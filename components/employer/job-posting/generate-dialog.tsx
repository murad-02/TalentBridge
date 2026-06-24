"use client";

import * as React from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  Textarea,
} from "@/components/ui";
import type { GenerateInputs } from "./data";

/**
 * "Generate with AI" modal (Module 13). Collects a few inputs, then hands them
 * back to the editor which streams a draft in. The button shows an 800ms inline
 * spinner before the draft begins, and the result is always positioned as a
 * starting point to review and edit — never an auto-post.
 */
export function GenerateDialog({
  open,
  onOpenChange,
  onGenerate,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onGenerate: (inputs: GenerateInputs) => void;
}) {
  const [inputs, setInputs] = React.useState<GenerateInputs>({
    highlights: "",
    mustHaves: "",
    niceToHaves: "",
  });
  const [loading, setLoading] = React.useState(false);

  const set = (k: keyof GenerateInputs, v: string) =>
    setInputs((prev) => ({ ...prev, [k]: v }));

  function handleGenerate() {
    setLoading(true);
    // 800ms inline spinner before the draft populates (Module 13 spec).
    window.setTimeout(() => {
      setLoading(false);
      onOpenChange(false);
      onGenerate(inputs);
    }, 800);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Generate a draft</DialogTitle>
          <DialogDescription>
            Give a few details and we&apos;ll draft a description. You&apos;ll
            review and edit it before posting.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="gen-highlights">Three to five highlights</Label>
            <Textarea
              id="gen-highlights"
              rows={3}
              value={inputs.highlights}
              onChange={(e) => set("highlights", e.target.value)}
              placeholder="Own the design system, ship to thousands of users, small focused team…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gen-must">Must-have skills</Label>
            <Textarea
              id="gen-must"
              rows={2}
              value={inputs.mustHaves}
              onChange={(e) => set("mustHaves", e.target.value)}
              placeholder="5+ years product design, Figma, design systems"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gen-nice" optional>
              Nice-to-haves
            </Label>
            <Textarea
              id="gen-nice"
              rows={2}
              value={inputs.niceToHaves}
              onChange={(e) => set("niceToHaves", e.target.value)}
              placeholder="Front-end experience, B2B background"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleGenerate}
            loading={loading}
            data-testid="job-generate-confirm"
          >
            Generate draft
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
