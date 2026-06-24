"use client";

import * as React from "react";
import { BookmarkPlus, SlidersHorizontal } from "lucide-react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  EmptyState,
  PageHeader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useToast,
} from "@/components/ui";
import { SearchX } from "lucide-react";
import { CandidateCard } from "./candidate-card";
import {
  CandidateFilterPanel,
  defaultCandidateFilters,
  filterCandidates,
  type CandidateFilters,
} from "./candidate-filters";
import { candidates, OPEN_ROLES, type Candidate } from "./data";

export function CandidatesView() {
  const { toast } = useToast();
  const [filters, setFilters] = React.useState<CandidateFilters>(
    defaultCandidateFilters,
  );
  const [blind, setBlind] = React.useState(false);
  const [selectedRole, setSelectedRole] = React.useState<string | null>(null);
  const [mobileFilters, setMobileFilters] = React.useState(false);
  const [inviteFor, setInviteFor] = React.useState<Candidate | null>(null);
  const [inviteRole, setInviteRole] = React.useState<string>("");

  const update = (patch: Partial<CandidateFilters>) =>
    setFilters((prev) => ({ ...prev, ...patch }));

  const results = React.useMemo(
    () => filterCandidates(candidates, filters),
    [filters],
  );

  function openInvite(candidate: Candidate) {
    setInviteFor(candidate);
    setInviteRole(
      selectedRole ?? OPEN_ROLES[0].title,
    );
  }

  function confirmInvite() {
    if (!inviteFor) return;
    const name = blind ? "Candidate" : inviteFor.name;
    setInviteFor(null);
    toast({
      title: "Invitation sent",
      description: `${name} was added to the ${inviteRole} pipeline at Applied, marked Sourced.`,
      variant: "success",
    });
  }

  const filterPanel = (
    <CandidateFilterPanel
      filters={filters}
      onChange={update}
      blind={blind}
      onBlindChange={setBlind}
    />
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Talent search"
        description="Find and reach out to candidates who match your open roles."
        actions={
          <Button
            variant="ghost"
            onClick={() =>
              toast({
                title: "Search saved",
                description: "We'll email you when new candidates match.",
                variant: "success",
              })
            }
          >
            <BookmarkPlus strokeWidth={1.75} />
            Save this search
          </Button>
        }
      />

      <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
        {/* Desktop filters */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
            {filterPanel}
          </div>
        </aside>

        <div>
          {/* Toolbar */}
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileFilters(true)}
            >
              <SlidersHorizontal strokeWidth={1.75} />
              Filters
            </Button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Match against</span>
              <Select
                value={selectedRole ?? "none"}
                onValueChange={(v) =>
                  setSelectedRole(v === "none" ? null : v)
                }
              >
                <SelectTrigger className="h-9 w-52" data-testid="candidates-role-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No role selected</SelectItem>
                  {OPEN_ROLES.map((r) => (
                    <SelectItem key={r.id} value={r.title}>
                      {r.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <span className="ml-auto text-sm text-muted">
              {results.length}{" "}
              {results.length === 1 ? "candidate" : "candidates"}
            </span>
          </div>

          {/* Results */}
          {results.length > 0 ? (
            <div>
              {results.map((c) => (
                <CandidateCard
                  key={c.id}
                  candidate={c}
                  blind={blind}
                  selectedRole={selectedRole}
                  onInvite={openInvite}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={SearchX}
              title="No candidates match these filters."
              description="Try removing a filter or widening the salary range."
              action={
                <Button
                  variant="secondary"
                  onClick={() => setFilters(defaultCandidateFilters)}
                >
                  Reset filters
                </Button>
              }
            />
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      <Drawer open={mobileFilters} onOpenChange={setMobileFilters}>
        <DrawerContent side="bottom" className="max-h-[85vh]">
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>{filterPanel}</DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Invite to apply */}
      <Dialog
        open={inviteFor !== null}
        onOpenChange={(o) => !o && setInviteFor(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite to apply</DialogTitle>
            <DialogDescription>
              {inviteFor &&
                `Choose the role to invite ${blind ? "this candidate" : inviteFor.name} to. They'll appear in your pipeline at Applied, marked Sourced.`}
            </DialogDescription>
          </DialogHeader>
          <Select value={inviteRole} onValueChange={setInviteRole}>
            <SelectTrigger>
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              {OPEN_ROLES.map((r) => (
                <SelectItem key={r.id} value={r.title}>
                  {r.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setInviteFor(null)}>
              Cancel
            </Button>
            <Button onClick={confirmInvite} data-testid="candidates-invite-confirm">
              Send invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
