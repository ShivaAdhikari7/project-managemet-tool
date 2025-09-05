import { z } from "zod";
import { TUserSchema } from "./user";

export const ProjectSchema = z.object({
  id: z.string().min(1, { message: "Project ID is required." }),
  name: z
    .string()
    .min(3, { message: "Project name must be at least 3 characters long." }),
  description: z
    .string()
    .min(5, { message: "Description must be at least 5 characters long." }),
  project_manager: z
    .array(TUserSchema)
    .min(1, { message: "At least one project manager must be selected." }),
  team_members: z
    .array(TUserSchema)
    .min(1, { message: "At least one team member must be selected." }),
  start_date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Start date must be a valid date.",
  }),
  end_date: z
    .string()
    .optional()
    .refine((val) => !val || !isNaN(Date.parse(val)), {
      message: "End date must be a valid date.",
    }),
  project_status: z.enum(
    ["not_started", "in_progress", "completed", "on_hold"],
    { message: "Please select a valid project status." }
  ),
  priority: z.enum(["low", "medium", "high"], {
    message: "Please select a valid priority.",
  }),
  created_by: z.string(),
  created_at: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Creation date must be a valid date.",
  }),
  progress: z
    .number()
    .min(0, { message: "Progress cannot be less than 0%" })
    .max(100, { message: "Progress cannot be more than 100%" }),
});

export const ProjectFormSchema = ProjectSchema.omit({
  created_at: true,
  progress: true,
  id: true,
}).extend({
  created_by: z.string().min(1, { message: "Creator ID is required." }),
  project_manager: z
    .array(z.string())
    .min(1, { message: "At least one project manager must be selected." }),
  team_members: z
    .array(z.string())
    .min(1, { message: "At least one team member must be selected." }),
});

export type Project = z.infer<typeof ProjectSchema>;
