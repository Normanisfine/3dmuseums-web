import { ProjectList } from "@/features/projects/project-list";
import { parseFilters } from "@/lib/collection";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  return <ProjectList {...parseFilters(params)} />;
}
