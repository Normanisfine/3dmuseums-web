import { ArtifactList } from "@/features/artifacts/artifact-list";
import { parseFilters } from "@/lib/collection";

export default async function ArtifactsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  return (
    <ArtifactList
      {...parseFilters(params)}
      project={typeof params.project === "string" ? params.project : ""}
    />
  );
}
