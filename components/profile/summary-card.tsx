"use client";

import * as React from "react";
import {
  Globe,
  Users,
  EyeOff,
  Moon,
  Eye,
  Download,
  Pencil,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, Button, Progress, Tooltip } from "@/components/ui";
import {
  VISIBILITY_LABEL,
  type Profile,
  type Visibility,
  type CompletenessTask,
} from "./data";

const VISIBILITY_ICON: Record<Visibility, React.ReactNode> = {
  public: <Globe className="size-3.5" strokeWidth={1.75} />,
  recruiters: <Users className="size-3.5" strokeWidth={1.75} />,
  hidden: <EyeOff className="size-3.5" strokeWidth={1.75} />,
};

export function SummaryCard({
  profile,
  percent,
  tasks,
  onDownload,
  onViewRecruiter,
  onEdit,
  onTaskClick,
}: {
  profile: Profile;
  percent: number;
  tasks: CompletenessTask[];
  onDownload: () => void;
  onViewRecruiter: () => void;
  onEdit: () => void;
  onTaskClick: (target: string) => void;
}) {
  return (
    <div className="flex flex-col gap-4 lg:sticky lg:top-[72px]">
      <div className="rounded-lg border border-border bg-surface p-6">
        <Avatar
          name={profile.name}
          size="lg"
          className="size-24 text-2xl font-semibold"
        />
        <h1 className="mt-4 text-xl font-bold tracking-tight text-ink">
          {profile.name}
        </h1>
        <p className="mt-1 text-sm text-ink-2">{profile.headline}</p>
        <p className="mt-1 text-sm text-muted">{profile.location}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs font-medium text-ink-2">
            {VISIBILITY_ICON[profile.visibility]}
            {VISIBILITY_LABEL[profile.visibility]}
          </span>
          {profile.stealth && (
            <Tooltip content="Stealth mode hides your profile from your current employer.">
              <span className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted">
                <Moon className="size-3.5" strokeWidth={1.75} />
                Stealth mode
              </span>
            </Tooltip>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-2">
          <Button variant="ghost" className="justify-start" onClick={onViewRecruiter}>
            <Eye strokeWidth={1.75} />
            View as recruiter
          </Button>
          <Button variant="ghost" className="justify-start" onClick={onDownload}>
            <Download strokeWidth={1.75} />
            Download as PDF
          </Button>
          <Button className="justify-start" onClick={onEdit}>
            <Pencil strokeWidth={1.75} />
            Edit profile
          </Button>
        </div>
      </div>

      {/* Completeness mini-card */}
      <div className="rounded-lg border border-border bg-surface p-5">
        <p className="text-sm font-semibold text-ink">
          Your profile is {percent}% complete.
        </p>
        <Progress value={percent} className="mt-3" />
        <ul className="mt-4 space-y-1">
          {tasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => onTaskClick(task.target)}
                className="flex w-full items-center gap-2.5 rounded-sm px-1.5 py-1.5 text-left text-sm transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                {task.done ? (
                  <CheckCircle2
                    className="size-4 shrink-0 text-success"
                    strokeWidth={1.75}
                  />
                ) : (
                  <Circle
                    className="size-4 shrink-0 text-muted-2"
                    strokeWidth={1.75}
                  />
                )}
                <span
                  className={cn(
                    task.done ? "text-muted line-through" : "text-ink-2",
                  )}
                >
                  {task.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
