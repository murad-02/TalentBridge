"use client";

import * as React from "react";
import Link from "next/link";
import { LayoutGrid, List as ListIcon, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PageHeader,
  Chip,
  EmptyState,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  useToast,
} from "@/components/ui";
import { BoardView } from "@/components/applications/board-view";
import { ListView } from "@/components/applications/list-view";
import { DetailDrawer } from "@/components/applications/detail-drawer";
import {
  applications as seedApplications,
  STALE_DAYS,
  type Application,
  type Stage,
} from "@/components/applications/data";

type View = "board" | "list";
type FilterKey = "all" | "week" | "stalled" | "offers";

const VIEW_KEY = "tb:applications-view";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All stages" },
  { key: "week", label: "This week" },
  { key: "stalled", label: "Stalled" },
  { key: "offers", label: "Offers" },
];

function applyFilter(apps: Application[], filter: FilterKey): Application[] {
  switch (filter) {
    case "week":
      return apps.filter((a) => a.lastActivityDays <= 7);
    case "stalled":
      return apps.filter((a) => a.daysInStage > STALE_DAYS && a.stage !== "Closed");
    case "offers":
      return apps.filter((a) => a.stage === "Offer");
    default:
      return apps;
  }
}

export default function ApplicationsPage() {
  const { toast } = useToast();

  const [apps, setApps] = React.useState<Application[]>(seedApplications);
  const [view, setView] = React.useState<View>("board");
  const [filter, setFilter] = React.useState<FilterKey>("all");

  // Detail drawer
  const [selected, setSelected] = React.useState<Application | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [drawerTab, setDrawerTab] = React.useState<"overview" | "notes">("overview");

  // Ghosting confirmation
  const [ghostTarget, setGhostTarget] = React.useState<Application | null>(null);

  // Restore the persisted view choice after mount (avoids hydration mismatch).
  React.useEffect(() => {
    const saved = window.localStorage.getItem(VIEW_KEY);
    if (saved === "board" || saved === "list") setView(saved);
  }, []);

  const setViewPersisted = React.useCallback((next: View) => {
    setView(next);
    window.localStorage.setItem(VIEW_KEY, next);
  }, []);

  const filtered = React.useMemo(() => applyFilter(apps, filter), [apps, filter]);

  const open = React.useCallback(
    (app: Application, tab: "overview" | "notes" = "overview") => {
      setSelected(app);
      setDrawerTab(tab);
      setDrawerOpen(true);
    },
    [],
  );

  // Keep the open drawer in sync with edits to the selected application.
  const selectedLive = selected
    ? apps.find((a) => a.id === selected.id) ?? null
    : null;

  const move = React.useCallback((id: string, stage: Stage) => {
    setApps((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, stage, daysInStage: 0, lastActivityDays: 0 } : a,
      ),
    );
  }, []);

  const withdraw = React.useCallback(
    (app: Application) => {
      move(app.id, "Closed");
      toast({
        title: "Application withdrawn",
        description: `${app.role} at ${app.company} moved to Closed.`,
      });
    },
    [move, toast],
  );

  const confirmGhost = React.useCallback(() => {
    if (!ghostTarget) return;
    move(ghostTarget.id, "Closed");
    toast({
      title: "Profile boost activated",
      description: "We'll surface your profile to other employers for 2 weeks.",
      variant: "success",
    });
    setGhostTarget(null);
  }, [ghostTarget, move, toast]);

  return (
    <div>
      <PageHeader
        title="Applications"
        description="Track every role you've applied to and what's next."
        actions={
          <div
            role="tablist"
            aria-label="View"
            className="inline-flex rounded-lg border border-border-strong bg-surface p-0.5"
          >
            <ViewButton
              active={view === "list"}
              onClick={() => setViewPersisted("list")}
              icon={<ListIcon strokeWidth={1.75} className="size-4" />}
              label="List"
            />
            <ViewButton
              active={view === "board"}
              onClick={() => setViewPersisted("board")}
              icon={<LayoutGrid strokeWidth={1.75} className="size-4" />}
              label="Board"
            />
          </div>
        }
      />

      {/* Filter strip */}
      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Chip
            key={f.key}
            asChild
            selected={filter === f.key}
            interactive
          >
            <button
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
            >
              {f.label}
            </button>
          </Chip>
        ))}
      </div>

      <div className="mt-6">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="No applications here"
            description={
              filter === "all"
                ? "You haven't applied to any roles yet. Browse open roles to get started."
                : "No applications match this filter. Try a different one."
            }
            action={
              filter === "all" ? (
                <Button asChild>
                  <Link href="/jobs">Browse jobs</Link>
                </Button>
              ) : (
                <Button variant="secondary" onClick={() => setFilter("all")}>
                  Show all
                </Button>
              )
            }
          />
        ) : view === "board" ? (
          <BoardView apps={filtered} onMove={move} onOpen={(a) => open(a)} />
        ) : (
          <ListView
            apps={filtered}
            onOpen={(a) => open(a)}
            onAddNote={(a) => open(a, "notes")}
            onWithdraw={withdraw}
            onGhost={(a) => setGhostTarget(a)}
          />
        )}
      </div>

      <DetailDrawer
        app={selectedLive}
        open={drawerOpen}
        initialTab={drawerTab}
        onOpenChange={setDrawerOpen}
        onGhost={(a) => setGhostTarget(a)}
      />

      {/* Ghosting confirmation — deliberate action only, never automatic. */}
      <Dialog
        open={ghostTarget !== null}
        onOpenChange={(o) => !o && setGhostTarget(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Mark as ghosted?</DialogTitle>
            <DialogDescription>
              We&apos;ll boost your profile to other employers for 2 weeks. This
              moves {ghostTarget?.role} at {ghostTarget?.company} to Closed.
              Continue?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setGhostTarget(null)}>
              Cancel
            </Button>
            <Button onClick={confirmGhost}>Boost my profile</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ViewButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-fast ease-ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface",
        active ? "bg-ink text-paper" : "text-muted hover:text-ink",
      )}
    >
      {icon}
      {label}
    </button>
  );
}
