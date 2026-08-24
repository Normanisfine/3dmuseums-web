import { FolderKanban } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default async function ProjectDetailPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return <><PageHeader eyebrow="Project" title="Project details" description={`Project ${projectId}`} /><EmptyState icon={FolderKanban} title="Project data is not connected" description="Metadata, artifacts, members, and project activity will render here through generated API operations." /></>;
}
