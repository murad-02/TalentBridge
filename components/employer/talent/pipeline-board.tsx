"use client";

import * as React from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
  closestCorners,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import { MessageSquare, X, XCircle } from "lucide-react";
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { PipelineCard } from "./pipeline-card";
import { CandidateDrawer } from "./candidate-drawer";
import { RejectionDialog } from "./rejection-dialog";
import {
  BOARD_COLUMNS,
  pipelineCandidates,
  type PipelineCandidate,
  type PipelineStage,
} from "./data";

function DraggableCard({
  candidate,
  selected,
  onClick,
}: {
  candidate: PipelineCandidate;
  selected: boolean;
  onClick: (e: React.MouseEvent) => void;
}) {
  const { setNodeRef, listeners, isDragging } = useDraggable({
    id: candidate.id,
  });
  return (
    <PipelineCard
      ref={setNodeRef}
      candidate={candidate}
      selected={selected}
      role="button"
      tabIndex={0}
      aria-label={`${candidate.name} — open details. Shift-click to select.`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(e as unknown as React.MouseEvent);
        }
      }}
      className={cn(isDragging && "opacity-40")}
      {...listeners}
    />
  );
}

function Column({
  stage,
  candidates,
  selected,
  onCardClick,
}: {
  stage: PipelineStage;
  candidates: PipelineCandidate[];
  selected: Set<string>;
  onCardClick: (c: PipelineCandidate, e: React.MouseEvent) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  return (
    <div className="flex min-w-[240px] flex-col rounded-xl bg-surface-2">
      <div className="sticky top-[56px] z-10 flex items-center justify-between rounded-t-xl bg-surface-2 px-3 py-2.5">
        <span className="text-sm font-semibold text-ink">{stage}</span>
        <span className="text-sm text-muted">{candidates.length}</span>
      </div>
      <div
        ref={setNodeRef}
        className={cn(
          "flex flex-1 flex-col gap-2 rounded-b-xl p-2 transition-colors duration-fast",
          isOver && "ring-2 ring-inset ring-ink/15",
        )}
      >
        {candidates.map((c) => (
          <DraggableCard
            key={c.id}
            candidate={c}
            selected={selected.has(c.id)}
            onClick={(e) => onCardClick(c, e)}
          />
        ))}
        {candidates.length === 0 && (
          <p className="px-1 py-6 text-center text-xs text-muted-2">
            Nothing here
          </p>
        )}
      </div>
    </div>
  );
}

export function PipelineBoard() {
  const { toast } = useToast();
  const [items, setItems] = React.useState<PipelineCandidate[]>(
    pipelineCandidates,
  );
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [drawer, setDrawer] = React.useState<PipelineCandidate | null>(null);
  const [rejecting, setRejecting] = React.useState<PipelineCandidate[]>([]);
  const [bulkMove, setBulkMove] = React.useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const byStage = React.useMemo(() => {
    const map = {} as Record<PipelineStage, PipelineCandidate[]>;
    for (const s of BOARD_COLUMNS) map[s] = [];
    for (const c of items) map[c.stage].push(c);
    return map;
  }, [items]);

  const activeCandidate = activeId
    ? items.find((c) => c.id === activeId)
    : null;

  function moveTo(ids: string[], stage: PipelineStage) {
    setItems((prev) =>
      prev.map((c) =>
        ids.includes(c.id) ? { ...c, stage, daysInStage: 0 } : c,
      ),
    );
  }

  function handleDragEnd(e: DragEndEvent) {
    setActiveId(null);
    const { active, over } = e;
    if (!over) return;
    const target = over.id as PipelineStage;
    const candidate = items.find((c) => c.id === active.id);
    if (!candidate || candidate.stage === target) return;

    if (target === "Closed") {
      // Rejection requires a structured reason — defer the move.
      setRejecting([candidate]);
      return;
    }
    moveTo([String(active.id)], target);
  }

  function handleCardClick(c: PipelineCandidate, e: React.MouseEvent) {
    if (e.shiftKey) {
      setSelected((prev) => {
        const next = new Set(prev);
        if (next.has(c.id)) next.delete(c.id);
        else next.add(c.id);
        return next;
      });
      return;
    }
    setDrawer(c);
  }

  const selectedCandidates = items.filter((c) => selected.has(c.id));

  function handleBulkMove(stage: string) {
    setBulkMove("");
    if (stage === "Closed") {
      setRejecting(selectedCandidates);
      return;
    }
    moveTo([...selected], stage as PipelineStage);
    toast({
      title: `Moved ${selected.size} to ${stage}`,
      variant: "success",
    });
    setSelected(new Set());
  }

  function confirmRejection(reasons: Record<string, string>) {
    const ids = Object.keys(reasons);
    moveTo(ids, "Closed");
    setRejecting([]);
    setSelected(new Set());
    toast({
      title: ids.length > 1 ? `${ids.length} candidates rejected` : "Candidate rejected",
      description: "A reason was recorded and shared.",
      variant: "success",
    });
  }

  const barVisible = selected.size >= 2;

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={(e: DragStartEvent) => setActiveId(String(e.active.id))}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="grid auto-cols-[minmax(240px,1fr)] grid-flow-col gap-3 overflow-x-auto pb-2">
          {BOARD_COLUMNS.map((stage) => (
            <Column
              key={stage}
              stage={stage}
              candidates={byStage[stage]}
              selected={selected}
              onCardClick={handleCardClick}
            />
          ))}
        </div>

        <DragOverlay
          dropAnimation={{
            duration: 180,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {activeCandidate ? (
            <PipelineCard candidate={activeCandidate} overlay className="opacity-95" />
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Floating bulk action bar — slides in from the bottom when ≥2 selected */}
      <div
        className={cn(
          "fixed bottom-6 left-1/2 z-40 -translate-x-1/2 transition-all [transition-duration:220ms] ease-ease",
          barVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0",
        )}
        role="region"
        aria-label="Bulk actions"
      >
        <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 shadow-overlay">
          <span className="px-1 text-sm font-medium text-ink">
            {selected.size} selected
          </span>
          <Select value={bulkMove} onValueChange={handleBulkMove}>
            <SelectTrigger className="h-9 w-40" aria-label="Move to stage">
              <SelectValue placeholder="Move to stage" />
            </SelectTrigger>
            <SelectContent>
              {BOARD_COLUMNS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              toast({ title: `Message to ${selected.size} candidates`, variant: "success" })
            }
          >
            <MessageSquare strokeWidth={1.75} />
            Message all
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-danger hover:bg-danger-soft hover:text-danger"
            onClick={() => setRejecting(selectedCandidates)}
          >
            <XCircle strokeWidth={1.75} />
            Send rejection
          </Button>
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            aria-label="Clear selection"
            className="inline-flex size-8 items-center justify-center rounded-sm text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <X strokeWidth={1.75} className="size-4" />
          </button>
        </div>
      </div>

      <CandidateDrawer
        candidate={drawer}
        open={drawer !== null}
        onOpenChange={(o) => !o && setDrawer(null)}
      />

      <RejectionDialog
        candidates={rejecting}
        open={rejecting.length > 0}
        onOpenChange={(o) => !o && setRejecting([])}
        onConfirm={confirmRejection}
      />
    </>
  );
}
