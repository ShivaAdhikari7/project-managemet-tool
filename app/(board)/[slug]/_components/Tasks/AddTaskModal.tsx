import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "convex/react";
import { toast } from "sonner";
import { useImageUpload } from "@/hooks/useImageUpload";

import { api } from "@/convex/_generated/api";
import { TaskFormSchema, type TaskFormData } from "@/schema/task";

import {
  Dialog,
  DialogHeader,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";

import { FormInput } from "@/components/shared/form/FormInput";
import { FormTextarea } from "@/components/shared/form/FormTextarea";
import { FormSelect } from "@/components/shared/form/FormSelect";
import { FormMultiSelect } from "@/components/shared/form/FormMultiSelect";
import { FormDatePicker } from "@/components/shared/form/FormDatePicker";
import { FormFileUpload } from "@/components/shared/form/FormFileUpload";

interface AddTaskModalProps {
  column_id: string;
  open: boolean;
  setIsOpen: (open: boolean) => void;
}

export function AddTaskModal({
  column_id,
  open,
  setIsOpen,
}: AddTaskModalProps) {
  const addTask = useMutation(api.tasks.addTask);
  const currentUser = useQuery(api.users.getCurrentUser);
  const allUsers = useQuery(api.users.getAllUsers);
  const { uploadImages } = useImageUpload();

  const userOptions =
    allUsers?.map((user) => ({
      value: user.id,
      label: user.name ?? "",
    })) ?? [];

  const priorityOptions = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
  ];

  const form = useForm<TaskFormData>({
    resolver: zodResolver(TaskFormSchema),
    defaultValues: {
      title: "",
      description: "",
      assignee: [],
      end_date: "",
      start_date: "",
      priority: "high",
      descriptionSummary: "",
      attachments: [],
    },
  });

  async function onSubmit(values: TaskFormData) {
    try {
      const validatedData = TaskFormSchema.parse(values);

      const attachmentIds = validatedData.attachments?.length
        ? await uploadImages(validatedData.attachments)
        : [];

      const payload = {
        title: validatedData.title.trim(),
        column_id,
        created_by: currentUser?.id || "",
        description: validatedData.description.trim(),
        descriptionSummary: validatedData.descriptionSummary.trim(),
        assignee: validatedData.assignee,
        end_date: validatedData.end_date || "",
        start_date: validatedData.start_date || "",
        priority: validatedData.priority,
        sort_order: 0,
        attachments: attachmentIds,
      };

      const result = await addTask(payload);

      if (result?.success && result.addedTask) {
        toast.success(`Task "${result.addedTask.title}" created successfully`);
        form.reset();
        setIsOpen(false);
      } else {
        throw new Error("No result returned from addTask");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to create task");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="mb-4 text-2xl">Add New Task</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                control={form.control}
                name="title"
                label="Task Title"
                placeholder="Enter task title"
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
              name="assignee"
              label="Assign To"
              placeholder="Select team members"
              searchPlaceholder="Search users..."
              options={userOptions}
            />

            <FormInput
              control={form.control}
              name="descriptionSummary"
              label="Summary"
              placeholder="Quick summary of the task"
              required
            />

            <FormTextarea
              control={form.control}
              name="description"
              label="Detailed Description"
              placeholder="Enter detailed task description"
              rows={4}
              required
            />
            <FormFileUpload
              control={form.control}
              name="attachments"
              label="Attachments (Images Only)"
              accept="image/jpeg,image/png,image/jpg,image/svg+xml"
              multiple
              dragDrop
            />

            <div className="flex gap-4">
              <Button
                variant="primary"
                type="submit"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Creating..." : "Create Task"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
