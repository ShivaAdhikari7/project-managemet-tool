import { z } from "zod";
import { TUserSchema } from "./user";

const imageTypes = ["image/jpeg", "image/png", "image/jpg", "image/svg+xml"];
export const TaskSchema = z.object({
  id: z.string(),
  column_id: z.string(),
  title: z.string().min(1, { message: "Task name is required" }),
  description: z.string().min(1, { message: "Description is required" }),
  assignee: z.array(TUserSchema).optional(),
  end_date: z.string().optional(),
  start_date: z.string().optional(),
  priority: z.enum(["low", "medium", "high"], {
    message: "Please select a valid priority",
  }),
  sort_order: z.number(),
  created_at: z.string().optional(),
  created_by: z.string().optional(),
  descriptionSummary: z.string().min(1, { message: "Summary is required" }),
  attachments: z.any().optional(),
});

export const TaskFormSchema = z
  .object({
    title: z.string().min(1, { message: "Task title is required" }),
    description: z.string().min(1, { message: "Description is required" }),
    descriptionSummary: z.string().min(1, { message: "Summary is required" }),
    assignee: z.array(z.string()).min(0), // Allow empty array
    priority: z.enum(["low", "medium", "high"], {
      message: "Please select a valid priority",
    }),
    start_date: z.string().optional(),
    end_date: z.string().optional(),
    attachments: z
      .array(
        z.instanceof(File).refine((file) => imageTypes.includes(file.type), {
          message: "Only .jpg, .jpeg, .png, or .svg files are allowed",
        })
      )
      .optional(),
  })
  .refine(
    (data) => {
      if (data.start_date && data.end_date) {
        return new Date(data.start_date) <= new Date(data.end_date);
      }
      return true;
    },
    {
      message: "End date must be after or equal to start date",
      path: ["end_date"],
    }
  );

export type Task = z.infer<typeof TaskSchema>;
export type TaskFormData = z.infer<typeof TaskFormSchema>;
