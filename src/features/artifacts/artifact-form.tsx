"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { TextAreaField, TextField } from "@/components/ui/form-controls";
import { Modal } from "@/components/ui/modal";
import type { Project } from "@/features/projects/api";
import { useCreateArtifact } from "./api";

const schema = z.object({
  project: z.string().uuid("Choose a project."),
  name: z.string().trim().min(1, "Artifact name is required.").max(255),
  material: z.string().trim().max(255).optional(),
  object_type: z.string().trim().max(255).optional(),
  location: z.string().trim().max(255).optional(),
  era: z.string().trim().max(255).optional(),
  description: z.string().trim().max(4000).optional(),
});
type Fields = z.infer<typeof schema>;

export function ArtifactForm({
  open,
  projects,
  initialProject = "",
  moreProjects,
  onClose,
  onCreated,
}: {
  open: boolean;
  projects: Project[];
  initialProject?: string;
  moreProjects?: React.ReactNode;
  onClose: () => void;
  onCreated: (id: string) => void;
}) {
  const mutation = useCreateArtifact();
  const form = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: {
      project: initialProject,
      name: "",
      material: "",
      object_type: "",
      location: "",
      era: "",
      description: "",
    },
  });
  const close = () => {
    form.reset();
    mutation.reset();
    onClose();
  };
  return (
    <Modal
      open={open}
      title="New artifact"
      description="Document a museum object in an existing project."
      onClose={close}
    >
      <form
        onSubmit={form.handleSubmit((values) =>
          mutation.mutate(values, { onSuccess: (artifact) => onCreated(artifact.id) }),
        )}
        className="space-y-5"
      >
        <label className="block text-sm font-medium" htmlFor="artifact-project">
          Project
          <select
            id="artifact-project"
            {...form.register("project")}
            className="mt-2 h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm"
          >
            <option value="">Select a project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
          {form.formState.errors.project && (
            <span className="mt-1 block text-xs text-[var(--danger)]">
              {form.formState.errors.project.message}
            </span>
          )}
        </label>
        {moreProjects}
        <TextField
          id="artifact-name"
          label="Artifact name"
          registration={form.register("name")}
          error={form.formState.errors.name}
          placeholder="Painted amphora"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="artifact-type"
            label="Object type"
            registration={form.register("object_type")}
            error={form.formState.errors.object_type}
          />
          <TextField
            id="artifact-material"
            label="Material"
            registration={form.register("material")}
            error={form.formState.errors.material}
          />
          <TextField
            id="artifact-era"
            label="Era"
            registration={form.register("era")}
            error={form.formState.errors.era}
          />
          <TextField
            id="artifact-location"
            label="Location"
            registration={form.register("location")}
            error={form.formState.errors.location}
          />
        </div>
        <TextAreaField
          id="artifact-description"
          label="Description"
          registration={form.register("description")}
          error={form.formState.errors.description}
        />
        {mutation.isError && (
          <p role="alert" className="text-sm text-[var(--danger)]">
            {mutation.error.message}
          </p>
        )}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={close}
            className="h-10 rounded-lg border border-border px-4 text-sm"
          >
            Cancel
          </button>
          <button
            disabled={mutation.isPending}
            className="h-10 rounded-lg bg-[#1c2825] px-4 text-sm font-medium text-white disabled:opacity-50"
          >
            {mutation.isPending ? "Creating…" : "Create artifact"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
