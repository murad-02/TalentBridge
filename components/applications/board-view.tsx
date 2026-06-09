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
import { cn } from "@/lib/utils";
import { ApplicationCard } from "./application-card";
import { STAGES, type Application, type Stage } from "./data";

/** A card the user can drag between columns. Pointer-drag for mouse, click or
 *  Enter/Space to open the detail drawer (keyboard users get full access via
 *  the List view's table rows too). */
function DraggableCard({
  app,
  onOpen,
}: {
  app: Application;
  onOpen: (app: Application) => void;
}) {
  const { setNodeRef, listeners, isDragging } = useDraggable({ id: app.id });
  return (
    <ApplicationCard
      ref={setNodeRef}
      app={app}
      role="button"
      tabIndex={0}
      aria-label={`${app.role} at ${app.company} — open details`}
      onClick={() => onOpen(app)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(app);
        }
      }}
      className={cn(isDragging && "opacity-40")}
      {...listeners}
    />
  );
}

function Column({
  stage,
  apps,
  onOpen,
}: {
  stage: Stage;
  apps: Application[];
  onOpen: (app: Application) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  return (
    <div className="flex min-w-[260px] flex-col rounded-xl bg-surface-2 lg:min-w-0">
      <div className="sticky top-[64px] z-10 flex items-center justify-between rounded-t-xl bg-surface-2 px-3 py-2.5">
        <span className="text-sm font-semibold text-ink">{stage}</span>
        <span className="text-sm text-muted">{apps.length}</span>
      </div>
      <div
        ref={setNodeRef}
        className={cn(
          "flex flex-1 flex-col gap-2 rounded-b-xl p-2 transition-colors duration-fast",
          isOver && "bg-surface-2 ring-2 ring-inset ring-ink/15",
        )}
      >
        {apps.map((app) => (
          <DraggableCard key={app.id} app={app} onOpen={onOpen} />
        ))}
        {apps.length === 0 && (
          <p className="px-1 py-6 text-center text-xs text-muted-2">
            Nothing here
          </p>
        )}
      </div>
    </div>
  );
}

export function BoardView({
  apps,
  onMove,
  onOpen,
}: {
  apps: Application[];
  onMove: (id: string, stage: Stage) => void;
  onOpen: (app: Application) => void;
}) {
  const [activeId, setActiveId] = React.useState<string | null>(null);

  // distance:5 lets a plain click open the drawer instead of starting a drag.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const byStage = React.useMemo(() => {
    const map = {} as Record<Stage, Application[]>;
    for (const s of STAGES) map[s] = [];
    for (const a of apps) map[a.stage].push(a);
    return map;
  }, [apps]);

  const activeApp = activeId ? apps.find((a) => a.id === activeId) : null;

  function handleStart(e: DragStartEvent) {
    setActiveId(String(e.active.id));
  }
  function handleEnd(e: DragEndEvent) {
    setActiveId(null);
    const { active, over } = e;
    if (!over) return;
    const targetStage = over.id as Stage;
    const app = apps.find((a) => a.id === active.id);
    if (app && STAGES.includes(targetStage) && app.stage !== targetStage) {
      onMove(String(active.id), targetStage);
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleStart}
      onDragEnd={handleEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className="grid auto-cols-[minmax(260px,1fr)] grid-flow-col gap-3 overflow-x-auto pb-2 lg:grid-flow-row lg:grid-cols-5 lg:overflow-visible">
        {STAGES.map((stage) => (
          <Column
            key={stage}
            stage={stage}
            apps={byStage[stage]}
            onOpen={onOpen}
          />
        ))}
      </div>

      {/* Drag preview: the card itself at 95% opacity, no rotation. Drop settles
          over 180ms ease-out (§1.8). */}
      <DragOverlay
        dropAnimation={{
          duration: 180,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {activeApp ? (
          <ApplicationCard app={activeApp} overlay className="opacity-95" />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
