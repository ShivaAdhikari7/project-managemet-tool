// helper.ts
import { Doc } from "./_generated/dataModel";

export function toUserResponse(user: Doc<"users">) {
  return {
    id: user._id,
    createdAt: user._creationTime,
    name: user.name,
    imageUrl: user.image,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  };
}

export type UserResponse = ReturnType<typeof toUserResponse>;
