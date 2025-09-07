import { z } from "zod";

export const TaskSchema = z.object({
  id: z.string(),
  column_id: z.string(),
  title: z.string().min(1, { message: "Task name is required" }),
  description: z.string().min(1, { message: "Description is required" }),
  assignee: z.array(z.string()).optional(),
  due_date: z.string().optional(),
  priority: z.enum(["low", "medium", "high"], {
    message: "Please select a valid priority",
  }),
  sort_order: z.number(),
  created_at: z.string(),
});

export const TaskFormSchema = TaskSchema.omit({
  created_at: true,
  id: true,
  sort_order: true,
  created_by: true,
}).extend({
  created_by: z.string(),
  assignee: z.array(z.string()),
});

export type Task = z.infer<typeof TaskSchema>;
