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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import MultiSelect from "@/components/shared/multi-select";
import { Textarea } from "@/components/ui/textarea";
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
    let updatedProject;
    const { created_by, ...rest } = values;

    if (isEdit && project && user) {
      try {
        updatedProject = await updateProject({
          projectId: project.id as Id<"projects">,
          updated_by: user?.id as Id<"users">,
          created_by: user.id as Id<"users">,
          ...rest,
        });
        toast.success(
          `${updatedProject?.updatedProject?.name} is updated successfuly`
        );
      } catch (err) {
        toast.error("Unable to update the project");
      }
    } else {
      try {
        const addedProject = await addProject(values);
        toast.success(
          `${addedProject?.addedProject?.name} is updated successfuly`
        );
      } catch (err) {
        toast.error("Project cannot be created");
      }
    }

    form.reset();
    setIsOpen(false);
  }

  const userOptions = allUsers?.map((user) => ({
    value: user.id,
    label: user.name ?? "",
  }));

  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl mb-10">
            {isEdit ? "Edit Project" : "Add new Project"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter Project Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Priority</FormLabel>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="project_status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Status</FormLabel>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="not_started">
                            Not Started
                          </SelectItem>
                          <SelectItem value="in_progress">
                            In Progress
                          </SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="on_hold">On Hold</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="project_manager"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Manager</FormLabel>
                    <FormControl>
                      <MultiSelect
                        options={userOptions!}
                        selected={field.value || []}
                        onChange={field.onChange}
                        placeholder="Select Project Manager"
                        searchPlaceholder="Search users..."
                        className="w-full"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="start_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start date</FormLabel>
                    <FormControl>
                      <Input {...field} type="date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="end_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End date</FormLabel>
                    <FormControl>
                      <Input {...field} type="date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="team_members"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Team Members</FormLabel>
                  <FormControl>
                    <MultiSelect
                      options={userOptions!}
                      selected={field.value || []}
                      onChange={field.onChange}
                      placeholder="Select team members"
                      searchPlaceholder="Search users..."
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Enter Description</FormLabel>
                  <FormControl>
                    <Textarea
                      className="h-32 w-full resize-none"
                      placeholder="Enter Project description"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button variant="primary" type="submit">
              {isEdit ? "Update" : "Submit"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
