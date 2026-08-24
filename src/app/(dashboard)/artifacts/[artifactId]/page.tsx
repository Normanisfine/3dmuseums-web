import { ArtifactDetail } from "@/features/artifacts/artifact-detail";

export default async function ArtifactDetailPage({ params }: { params: Promise<{ artifactId: string }> }) {
  const { artifactId } = await params;
  return <ArtifactDetail artifactId={artifactId} />;
}
