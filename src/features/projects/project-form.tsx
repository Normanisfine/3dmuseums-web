"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { TextAreaField, TextField } from "@/components/ui/form-controls";
import { Modal } from "@/components/ui/modal";
import { useCreateProject } from "./api";

const schema = z.object({ name: z.string().trim().min(1, "Project name is required.").max(255), description: z.string().trim().max(4000).optional() });
type Fields = z.infer<typeof schema>;

export function ProjectForm({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: (id: string) => void }) {
  const mutation = useCreateProject();
  const form = useForm<Fields>({ resolver: zodResolver(schema), defaultValues: { name: "", description: "" } });
  const close = () => { form.reset(); mutation.reset(); onClose(); };
  return <Modal open={open} title="New project" description="Create a collection for related artifacts." onClose={close}><form onSubmit={form.handleSubmit((values) => mutation.mutate(values, { onSuccess: (project) => { form.reset(); onCreated(project.id); } }))} className="space-y-5"><TextField id="project-name" label="Project name" registration={form.register("name")} error={form.formState.errors.name} placeholder="Ancient ceramics" /><TextAreaField id="project-description" label="Description" registration={form.register("description")} error={form.formState.errors.description} placeholder="Purpose and scope of this collection" />{mutation.isError && <p role="alert" className="text-sm text-[var(--danger)]">{mutation.error.message}</p>}<div className="flex justify-end gap-3"><button type="button" onClick={close} className="h-10 rounded-lg border border-border px-4 text-sm font-medium">Cancel</button><button disabled={mutation.isPending} className="h-10 rounded-lg bg-[#1c2825] px-4 text-sm font-medium text-white disabled:opacity-50">{mutation.isPending ? "Creating…" : "Create project"}</button></div></form></Modal>;
}
