import { z } from "zod";
import { TUserSchema } from "./user";
import { v } from "convex/values";

export const CommentSchema = z.object({
  _id: z.string(),
  content: z.string(),
  created_at: z.string(),
  parent_comment_id: z.string().optional(),
  task_id: z.string(),
  is_edited: z.boolean(),
  user: TUserSchema,
});

export const CommentFormSchema = z.object({
  content: z.string().min(1, { message: "The field is required" }),
});
export type Comment = z.infer<typeof CommentSchema> & {
  replies?: Comment[];
};
export type CommentForm = z.infer<typeof CommentFormSchema>;
