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
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { REJECTION_REASONS, type PipelineCandidate } from "./data";

/**
 * Mandatory rejection-reason dialog (Module 14). Moving a candidate to Closed
 * requires a structured reason — free-text-only rejections are not possible.
 * Bulk rejections still require a reason per candidate: the confirm button stays
 * disabled until every selected candidate has one.
 */
export function RejectionDialog({
  candidates,
  open,
  onOpenChange,
  onConfirm,
}: {
  candidates: PipelineCandidate[];
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onConfirm: (reasons: Record<string, string>, note: string) => void;
}) {
  const [reasons, setReasons] = React.useState<Record<string, string>>({});
  const [note, setNote] = React.useState("");

  // Reset whenever the set of candidates changes (new rejection action).
  React.useEffect(() => {
    setReasons({});
    setNote("");
  }, [candidates]);

  const allChosen =
    candidates.length > 0 && candidates.every((c) => reasons[c.id]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {candidates.length > 1
              ? `Reject ${candidates.length} candidates`
              : "Reject candidate"}
          </DialogTitle>
          <DialogDescription>
            A reason is required for every candidate. It is shared with the
            candidate to keep the process accountable.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-72 space-y-4 overflow-y-auto">
          {candidates.map((c) => (
            <div key={c.id} className="space-y-1.5">
              <Label htmlFor={`reason-${c.id}`}>{c.name}</Label>
              <Select
                value={reasons[c.id] ?? ""}
                onValueChange={(v) =>
                  setReasons((prev) => ({ ...prev, [c.id]: v }))
                }
              >
                <SelectTrigger
                  id={`reason-${c.id}`}
                  data-testid={`rejection-reason-${c.id}`}
                >
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  {REJECTION_REASONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="rejection-note" optional>
            Additional note
          </Label>
          <Input
            id="rejection-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="One line of context (optional)"
          />
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            disabled={!allChosen}
            onClick={() => onConfirm(reasons, note)}
            data-testid="rejection-confirm"
          >
            Send rejection
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
