import { JobPostingWizard } from "@/components/employer/job-posting/wizard";

/**
 * AI-assisted job posting flow (Module 13). A 5-step wizard inside the employer
 * shell: role basics, description (rich text + AI draft + inclusivity check),
 * skills, mandatory compensation, and review/post.
 */
export const metadata = {
  title: "Post a job — TalentBridge for Employers",
};

export default function NewJobPage() {
  return <JobPostingWizard />;
}
