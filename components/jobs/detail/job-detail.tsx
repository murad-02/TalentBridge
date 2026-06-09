"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Bookmark,
  Check,
  ArrowRight,
  Info,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Button,
  Card,
  CardBody,
  Chip,
  Badge,
  Tooltip,
  useToast,
} from "@/components/ui";
import { CompanyLogo } from "@/components/app-shell/company-logo";
import { MatchRing } from "@/components/dashboard/match-ring";
import { Section } from "./section";
import { VideoCard } from "./video-card";
import { ApplyDrawer } from "./apply-drawer";
import {
  postedLabel,
  salaryRange,
  requiredSkills,
  matchInterpretation,
  employerScore,
  careerTrajectory,
  dayInLifeVideos,
  companyBlurb,
  similarRoles,
  roleDescription,
} from "../detail-data";
import type { Job } from "../data";

function Dot() {
  return (
    <span aria-hidden className="text-muted-2">
      ·
    </span>
  );
}

export function JobDetail({ job }: { job: Job }) {
  const router = useRouter();
  const { toast } = useToast();
  const [saved, setSaved] = React.useState(false);
  const [applyOpen, setApplyOpen] = React.useState(false);

  const reqSkills = requiredSkills(job);
  const videos = dayInLifeVideos(job);
  const trajectory = careerTrajectory(job);
  const score = employerScore(job);
  const similar = similarRoles(job);
  const description = roleDescription(job);

  function toggleSave() {
    setSaved((s) => {
      const next = !s;
      toast({
        title: next ? "Saved" : "Removed from saved",
        description: next ? `${job.role} at ${job.company}` : undefined,
        variant: next ? "success" : "default",
      });
      return next;
    });
  }

  return (
    <div className="pb-24 lg:pb-0">
      {/* Header — full width above both columns */}
      <div className="border-b border-border-subtle pb-6">
        <Link
          href="/jobs"
          className="-ml-1.5 inline-flex items-center gap-1 rounded-sm py-1 pl-1 pr-2 text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <ChevronLeft className="size-4" strokeWidth={1.75} />
          Back to jobs
        </Link>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <CompanyLogo name={job.company} size={56} />
              <span className="text-sm text-muted">{job.company}</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
              {job.role}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
              <span>{job.remote ? "Remote" : job.location}</span>
              <Dot />
              <span>{job.workType}</span>
              <Dot />
              <span>{salaryRange(job)}</span>
              <Dot />
              <span>Posted {postedLabel(job.postedDaysAgo)}</span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <MatchRing value={job.score} size={56} />
              <p className="text-sm text-ink-2">{matchInterpretation(job)}</p>
            </div>
          </div>

          {/* Header actions — right-aligned on desktop */}
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="ghost" onClick={toggleSave} aria-pressed={saved}>
              <Bookmark
                strokeWidth={1.75}
                className={cn(saved && "fill-current")}
              />
              {saved ? "Saved" : "Save"}
            </Button>
            <Button onClick={() => setApplyOpen(true)}>Apply</Button>
          </div>
        </div>
      </div>

      {/* Two-column body. flex-col-reverse puts the sidebar on top on mobile
          (spec: "sidebar moves to the top"); the desktop grid restores order. */}
      <div className="mt-8 flex flex-col-reverse gap-8 lg:grid lg:grid-cols-[65fr_35fr] lg:items-start">
        {/* Left column — scrolling content */}
        <div className="flex flex-col gap-8">
          <Section title="About this role">
            <div className="max-w-reading space-y-4">
              {description.map((block, i) => (
                <div key={i} className="space-y-2">
                  {block.heading && (
                    <h3 className="text-lg font-semibold text-ink">
                      {block.heading}
                    </h3>
                  )}
                  {block.body.length > 1 ? (
                    <ul className="list-disc space-y-1.5 pl-5 text-base leading-relaxed text-ink-2 marker:text-muted-2">
                      {block.body.map((line, j) => (
                        <li key={j}>{line}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-base leading-relaxed text-ink-2">
                      {block.body[0]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Section>

          <Section title="Required skills">
            <div className="flex flex-wrap gap-2">
              {reqSkills.map((s) => (
                <Chip key={s.name} className={cn(s.has && "pl-2")}>
                  {s.has && (
                    <Check
                      className="size-3.5 text-success"
                      strokeWidth={2.25}
                      aria-label="You have this skill"
                    />
                  )}
                  {s.name}
                </Chip>
              ))}
            </div>
          </Section>

          <Section title="About the company">
            <div className="flex items-start gap-4">
              <CompanyLogo name={job.company} size={48} />
              <div className="max-w-reading">
                <p className="text-base leading-relaxed text-ink-2">
                  {companyBlurb(job)}
                </p>
                <Link
                  href={`/companies/${job.company.toLowerCase()}`}
                  className="mt-2 inline-flex items-center gap-1 rounded-sm text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  View company page
                  <ArrowUpRight className="size-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </Section>

          {videos.length > 0 && (
            <Section title="Day in the life">
              <div className="grid gap-4 sm:grid-cols-2">
                {videos.map((v) => (
                  <VideoCard key={v.id} video={v} />
                ))}
              </div>
            </Section>
          )}

          <Section title="Career trajectory">
            <p className="mb-4 max-w-reading text-sm text-muted">
              A typical path from this role. Each step links to roles like it.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {trajectory.map((node, i) => (
                <React.Fragment key={i}>
                  <Link
                    href={`/jobs?role=${encodeURIComponent(node.role)}`}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-sm font-medium transition-colors duration-fast ease-ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
                      i === 0
                        ? "border-ink bg-ink text-paper"
                        : "border-border bg-surface text-ink-2 hover:border-border-strong hover:bg-surface-2",
                    )}
                  >
                    {node.role}
                  </Link>
                  {i < trajectory.length - 1 && (
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-2"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </Section>
        </div>

        {/* Right column — sticky sidebar (desktop) */}
        <aside className="flex flex-col gap-4 lg:sticky lg:top-[72px]">
          {/* Apply card */}
          <Card>
            <CardBody className="space-y-3">
              <p className="text-base font-semibold text-ink">
                Apply for this role
              </p>
              <Button className="w-full" onClick={() => setApplyOpen(true)}>
                Submit application
              </Button>
              <Button
                variant="ghost"
                className="w-full"
                onClick={toggleSave}
                aria-pressed={saved}
              >
                {saved ? "Saved for later" : "Save for later"}
              </Button>
              <dl className="space-y-2 border-t border-border-subtle pt-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Posted</dt>
                  <dd className="text-ink-2">{postedLabel(job.postedDaysAgo)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Applicants so far</dt>
                  <dd className="text-ink-2">{job.applicants}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Typically responds in</dt>
                  <dd className="text-ink-2">{score.respondsInDays} days</dd>
                </div>
              </dl>
            </CardBody>
          </Card>

          {/* Employer accountability card */}
          <Card>
            <CardBody className="space-y-3">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-semibold text-ink">
                  Employer Response Score
                </p>
                <Tooltip content="How reliably this employer responds to applicants — based on response time, process completion, and ghosting rate.">
                  <button
                    type="button"
                    aria-label="About the Employer Response Score"
                    className="inline-flex size-5 items-center justify-center rounded-full text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <Info className="size-4" strokeWidth={1.75} />
                  </button>
                </Tooltip>
              </div>

              <p className="flex items-baseline gap-1">
                <span className="text-3xl font-bold tracking-tight text-ink">
                  {score.score}
                </span>
                <span className="text-base text-muted">/ 100</span>
              </p>
              <p className="text-sm text-muted">{score.percentileLabel}</p>

              <div
                className="h-1.5 overflow-hidden rounded-full bg-surface-2"
                role="img"
                aria-label={`${score.percentile}th percentile`}
              >
                <div
                  className="h-full rounded-full bg-ink"
                  style={{ width: `${score.percentile}%` }}
                />
              </div>
            </CardBody>
          </Card>

          {/* Similar roles card */}
          <Card>
            <CardBody className="space-y-1">
              <p className="mb-2 text-sm font-semibold text-ink">
                Similar roles you might like
              </p>
              {similar.map((s) => (
                <Link
                  key={s.id}
                  href={`/jobs/${s.id}`}
                  className="-mx-2 flex items-center justify-between gap-3 rounded-sm px-2 py-2 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink">
                      {s.role}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {s.company}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-muted">
                    {salaryRange(s)}
                  </span>
                </Link>
              ))}
            </CardBody>
          </Card>
        </aside>
      </div>

      {/* Mobile fixed bottom bar — primary action only */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <Button className="w-full" onClick={() => setApplyOpen(true)}>
          Apply
        </Button>
      </div>

      <ApplyDrawer
        job={job}
        open={applyOpen}
        onOpenChange={setApplyOpen}
        onViewStatus={() => {
          setApplyOpen(false);
          router.push("/applications");
        }}
      />
    </div>
  );
}
