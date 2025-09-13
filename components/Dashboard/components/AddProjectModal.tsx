"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Project, ProjectFormSchema } from "@/schema/project";
import { useMutation } from "convex/react";
import { toast } from "sonner";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";

import { FormInput } from "@/components/shared/form/FormInput";
import { FormTextarea } from "@/components/shared/form/FormTextarea";
import { FormSelect } from "@/components/shared/form/FormSelect";
import { FormMultiSelect } from "@/components/shared/form/FormMultiSelect";
import { FormDatePicker } from "@/components/shared/form/FormDatePicker";

import { Id } from "@/convex/_generated/dataModel";

interface CreateProjectModalProps {
  open: boolean;
  setIsOpen: (open: boolean) => void;
  isEdit?: boolean;
  project?: Project;
}

export function CreateProjectModal({
  open,
  setIsOpen,
  isEdit,
  project,
}: CreateProjectModalProps) {
  const user = useQuery(api.users.getCurrentUser);
  const allUsers = useQuery(api.users.getAllUsers);

  const addProject = useMutation(api.projects.addProject);
  const updateProject = useMutation(api.projects.updateProject);

  const userOptions =
    allUsers?.map((user) => ({
      value: user.id,
      label: user.name ?? "Unnamed User",
    })) ?? [];

  const priorityOptions = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
  ];

  const statusOptions = [
    { value: "not_started", label: "Not Started" },
    { value: "in_progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "on_hold", label: "On Hold" },
  ];

  const form = useForm<z.infer<typeof ProjectFormSchema>>({
    resolver: zodResolver(ProjectFormSchema),
    defaultValues: {
      name: "",
      description: "",
      project_manager: [],
      team_members: [],
      start_date: "",
      end_date: "",
      project_status: "in_progress",
      priority: "high",
      created_by: user?.id || "",
    },
  });

  useEffect(() => {
    if (isEdit && project) {
      form.reset({
        name: project.name,
        description: project.description,
        project_manager:
          project.project_manager.map((item) =>
            typeof item === "string" ? item : item.id
          ) || [],
        team_members:
          project.team_members.map((item) =>
            typeof item === "string" ? item : item.id
          ) || [],
        start_date: project.start_date,
        end_date: project.end_date,
        project_status: project.project_status,
        priority: project.priority,
        created_by: project.created_by,
      });
    } else if (!isEdit && user?.id) {
      form.reset();
    }
  }, [isEdit, project, form, user?.id]);

  async function onSubmit(values: z.infer<typeof ProjectFormSchema>) {
    try {
      let result;
      const { created_by, ...rest } = values;

      if (isEdit && project && user) {
        result = await updateProject({
          projectId: project.id as Id<"projects">,
          updated_by: user?.id as Id<"users">,
          created_by: user.id as Id<"users">,
          ...rest,
        });

        if (result.updatedProject) {
          toast.success(
            `Project "${result.updatedProject.name}" updated successfully`
          );
          form.reset();
          setIsOpen(false);
        } else {
          throw new Error("No result returned from updateProject");
        }
      } else {
        result = await addProject(values);

        if (result?.success && result.addedProject) {
          toast.success(
            `Project "${result.addedProject.name}" created successfully`
          );
          form.reset();
          setIsOpen(false);
        } else {
          throw new Error("No result returned from addProject");
        }
      }
    } catch (err) {
      console.error(err);
      toast.error(
        isEdit ? "Failed to update project" : "Failed to create project"
      );
    }
  }

  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="mb-4 text-2xl">
            {isEdit ? "Edit Project" : "Add New Project"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                control={form.control}
                name="name"
                label="Project Name"
                placeholder="Enter project name"
                required
              />

              <FormSelect
                control={form.control}
                name="priority"
                label="Priority"
                placeholder="Select priority"
                options={priorityOptions}
                required
              />

              <FormSelect
                control={form.control}
                name="project_status"
                label="Project Status"
                placeholder="Select status"
                options={statusOptions}
                required
              />

              <FormMultiSelect
                control={form.control}
                name="project_manager"
                label="Project Manager"
                placeholder="Select project manager"
                searchPlaceholder="Search users..."
                options={userOptions}
              />

              <FormDatePicker
                control={form.control}
                name="start_date"
                label="Start Date"
                placeholder="Select start date"
              />

              <FormDatePicker
                control={form.control}
                name="end_date"
                label="End Date"
                placeholder="Select end date"
              />
            </div>

            <FormMultiSelect
              control={form.control}
              name="team_members"
              label="Team Members"
              placeholder="Select team members"
              searchPlaceholder="Search users..."
              options={userOptions}
            />

            <FormTextarea
              className="min-h-[10rem]"
              control={form.control}
              name="description"
              label="Project Description"
              placeholder="Enter project description"
              rows={4}
              required
            />

            <div className="flex gap-4">
              <Button
                variant="primary"
                type="submit"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting
                  ? isEdit
                    ? "Updating..."
                    : "Creating..."
                  : isEdit
                    ? "Update Project"
                    : "Create Project"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
