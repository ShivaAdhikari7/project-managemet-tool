import { z } from "zod";

export const ResourceFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  url: z.string().url("Please enter a valid URL"),
  created_by: z.string(),
});

export type Resource = {
  id: string;
  title: string;
  url: string;
  image?: string;
  project_id: string;
  created_by: string;
  created_at: string;
};
