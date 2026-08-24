import { Archive } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default async function ArtifactDetailPage({ params }: { params: Promise<{ artifactId: string }> }) {
  const { artifactId } = await params;
  return <><PageHeader eyebrow="Artifact" title="Artifact details" description={`Artifact ${artifactId}`} /><EmptyState icon={Archive} title="Artifact data is not connected" description="Metadata and future capture information will render here through generated API operations." /></>;
}
