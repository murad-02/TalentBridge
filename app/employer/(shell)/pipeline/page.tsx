import { PageHeader } from "@/components/ui";
import { PipelineBoard } from "@/components/employer/talent/pipeline-board";

/**
 * ATS pipeline (Module 14). A Kanban board of candidates across hiring stages.
 * Drag to advance; shift-click to multi-select for bulk actions. Moving anyone
 * to Closed requires a structured rejection reason.
 */
export const metadata = {
  title: "Pipeline — TalentBridge for Employers",
};

export default function PipelinePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Pipeline"
        description="Drag candidates between stages. Shift-click to select several for bulk actions."
      />
      <PipelineBoard />
    </div>
  );
}
