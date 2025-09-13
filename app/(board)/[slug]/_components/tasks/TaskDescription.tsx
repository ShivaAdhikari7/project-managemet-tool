"use client";

import { useState, useEffect } from "react";
import { Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";

import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";

import { TaskDescriptionBox } from "./TaskDescriptionBox";
import { Task, TaskUpdateData, TaskUpdateSchema } from "@/schema/task";
import { Column } from "@/schema/columns";
import { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { FormSelect } from "@/components/shared/form/FormSelect";
import { FormDatePicker } from "@/components/shared/form/FormDatePicker";
import { FormMultiSelect } from "@/components/shared/form/FormMultiSelect";
import { DeleteTaskModal } from "./DeleteTaskModal";
import { TaskComments } from "../comments/TaskComments";
import { TaskAttachments } from "./TaskAttachments";

export function TaskDescriptionSheet({
  open,
  setIsOpen,
  task,
  allColumns,
}: {
  open: boolean;
  setIsOpen: (open: boolean) => void;
  task: Task;
  allColumns?: Column[];
}) {
  console.log("Taks", task);
  const [editingTitle, setEditingTitle] = useState(false);
  const [taskTitle, setTasktitle] = useState(task.title);
  const [isdeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const updateTask = useMutation(api.tasks.updateTask);
  const currentUser = useQuery(api.users.getCurrentUser);
  const allUsers = useQuery(api.users.getAllUsers);

  const userOptions = allUsers?.map((user) => ({
    value: user.id,
    label: user.name ?? "Unknown User",
  }));

  const statusOptions = allColumns?.map((column) => ({
    value: column.id,
    label: column.name,
  }));

  const priorityOptions = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
  ];

  const form = useForm<TaskUpdateData>({
    resolver: zodResolver(TaskUpdateSchema),
    defaultValues: {
      assignee: [],
      start_date: "",
      end_date: "",
      column_id: "",
      priority: "low",
    },
  });

  useEffect(() => {
    if (open && task) {
      form.reset({
        start_date: task.start_date,
        end_date: task.end_date,
        assignee:
          task.assignee?.map((item) =>
            typeof item === "string" ? item : item.id
          ) || [],
        column_id: task.column_id,
        priority: task.priority,
      });
    }
  }, [task, open, form]);

  const handleTitleSave = async () => {
    setEditingTitle(false);
    try {
      await updateTask({
        taskId: task.id as Id<"tasks">,
        title: taskTitle,
        updated_by: currentUser?.id as Id<"users">,
      });
      toast.success(`Task title updated successfully`);
    } catch (err) {
      console.warn(err);
      toast.error("Unable to update title");
    }
  };

  const handleDeleteTask = async () => {
    setIsDeleteModalOpen(true);
  };

  async function onSubmit(values: TaskUpdateData) {
    try {
      await updateTask({
        updated_by: currentUser?.id as Id<"users">,
        taskId: task.id as Id<"tasks">,
        column_id: values.column_id as Id<"columns">,
        start_date: values.start_date,
        end_date: values.end_date,
        priority: values.priority,
      });
      toast.success("Task updated successfully");
    } catch (err) {
      console.log(err);
      toast.error("Failed to Update the data");
    }
  }

  return (
    <>
      <DeleteTaskModal
        open={isdeleteModalOpen}
        setOpen={setIsDeleteModalOpen}
        task={task}
      />

      <Sheet open={open} onOpenChange={setIsOpen}>
        <SheetContent className="w-full sm:max-w-xl flex flex-col">
          <SheetHeader>
            <SheetTitle className="text-xl font-bold">
              <div className="flex items-center gap-2">
                {editingTitle ? (
                  <Input
                    autoFocus
                    value={taskTitle}
                    onChange={(e) => setTasktitle(e.target.value)}
                    onBlur={handleTitleSave}
                    onKeyDown={(e) => e.key === "Enter" && handleTitleSave()}
                    className="text-lg font-medium"
                  />
                ) : (
                  <>
                    <span className="text-lg font-semibold">{task.title}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setEditingTitle(true)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
            </SheetTitle>
          </SheetHeader>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col flex-1"
            >
              <ScrollArea className="h-[83vh]  p-4">
                <div className="space-y-6 pb-20 px-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormSelect
                      control={form.control}
                      name="column_id"
                      label="Status"
                      options={statusOptions!}
                      required
                    />
                    <FormSelect
                      control={form.control}
                      name="priority"
                      label="Priority"
                      options={priorityOptions}
                      required
                    />
                    <FormDatePicker
                      control={form.control}
                      name="start_date"
                      label="Start Date"
                      placeholder="Select Start Date"
                    />
                    <FormDatePicker
                      control={form.control}
                      name="end_date"
                      label="End Date"
                      placeholder="Select End Date"
                    />
                  </div>

                  <FormMultiSelect
                    control={form.control}
                    name="assignee"
                    label="Team Members"
                    placeholder="Select assignee"
                    searchPlaceholder="Search users..."
                    options={userOptions!}
                  />

                  <div className="flex flex-col gap-10">
                    <TaskDescriptionBox task={task} />
                    <div className="space-y-6">
                      <TaskAttachments
                        taskId={task.id}
                        attachments={task.attachments || []}
                      />
                    </div>
                    <TaskComments task={task} />
                  </div>
                </div>
              </ScrollArea>

              <div className="p-4 border-t flex gap-2">
                <Button type="submit" variant="primary" className="flex-1">
                  Update Task
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleDeleteTask}
                  className="flex-1"
                >
                  Delete Task
                </Button>
              </div>
            </form>
          </Form>
        </SheetContent>
      </Sheet>
    </>
  );
}
