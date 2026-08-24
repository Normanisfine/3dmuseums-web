import { ProjectList } from "@/features/projects/project-list";
export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ search?: string; page?: string }> }) { const params = await searchParams; const parsedPage = Number(params.page ?? "1"); return <ProjectList search={params.search ?? ""} page={Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1} />; }
