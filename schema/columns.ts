import { z } from "zod";
import { Task } from "./task";

export const ColumnSchema = z.object({
  id: z.string(),
  name: z.string().min(1, { message: "Board name is required" }),
  project_id: z.string(),
  sort_order: z.number(),
  created_at: z.string(),
  created_by: z.string(),
});

export const ColumnFormSchema = ColumnSchema.omit({
  id: true,
  sort_order: true,
  created_at: true,
});
export type Column = z.infer<typeof ColumnSchema>;

export type ColumnWithTasks = Column & {
  tasks: Task[];
};
