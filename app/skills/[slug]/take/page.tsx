import { notFound } from "next/navigation";
import { AssessmentRunner } from "@/components/skills/assessment-runner";
import { assessments, getAssessment } from "@/components/skills/data";

/**
 * Assessment-taking screen (Module 11). Full-screen and deliberately outside the
 * (app) route group so it renders without the persistent sidebar/top bar.
 */
export function generateStaticParams() {
  return assessments.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const assessment = getAssessment(slug);
  return {
    title: assessment
      ? `${assessment.title} — Assessment`
      : "Assessment — TalentBridge",
  };
}

export default async function TakeAssessmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const assessment = getAssessment(slug);
  if (!assessment) notFound();

  return <AssessmentRunner assessment={assessment} />;
}
