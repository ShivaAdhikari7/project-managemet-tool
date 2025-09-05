import { Doc } from "./_generated/dataModel";
export type UserResponse = {
  id: string;
  name: string;
  email: string;
  imageUrl: string;
  createdAt: number;
};
export function toUserResponse(user: Doc<"users">): UserResponse {
  return {
    id: user._id.toString(),
    name: user.name ?? "",
    email: user.email ?? "",
    imageUrl: user.image ?? "",
    createdAt: user._creationTime,
  };
}
