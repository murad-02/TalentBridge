import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobDetail } from "@/components/jobs/detail/job-detail";
import { findJob } from "@/components/jobs/detail-data";
import { jobs } from "@/components/jobs/data";

/**
 * Job detail & application page (Module 7) at /jobs/[slug]. The slug is the job
 * id (e.g. "job-7"). Resolved on the server; the interactive surface (apply
 * drawer, save, video modals) lives in the JobDetail client component.
 */
export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = findJob(slug);
  if (!job) return { title: "Job not found · TalentBridge" };
  return {
    title: `${job.role} · ${job.company} · TalentBridge`,
    description: `${job.role} at ${job.company} — ${job.workType}, ${
      job.remote ? "Remote" : job.location
    }.`,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = findJob(slug);
  if (!job) notFound();
  return <JobDetail job={job} />;
}
