import { z } from "zod";

export const TUserSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  imageUrl: z.string().url().optional(),
  createdAt: z.number().int().nonnegative().optional(),
  role: z.string(),
  isActive: z.boolean(),
});

export type TUser = z.infer<typeof TUserSchema>;
