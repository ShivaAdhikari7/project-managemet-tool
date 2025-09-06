import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { toUserResponse } from "./helper";

export const getCurrentUser = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      return null;
    }
    const user = await ctx.db.get(userId);
    if (!user || !user.isActive) return null;
    return toUserResponse(user);
  },
});

export const getAllUsers = query({
  handler: async (ctx) => {
    const allUsers = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();
    return allUsers.map(toUserResponse);
  },
});

export const getUserById = query({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.id);
    if (!user || !user.isActive) return null;
    return toUserResponse(user);
  },
});

export const getUsersByRole = query({
  args: {
    role: v.union(
      v.literal("admin"),
      v.literal("manager"),
      v.literal("member")
    ),
  },
  handler: async (ctx, args) => {
    const users = await ctx.db
      .query("users")
      .filter((q) =>
        q.and(q.eq(q.field("role"), args.role), q.eq(q.field("isActive"), true))
      )
      .collect();
    return users.map(toUserResponse);
  },
});

export const isCurrentUserAdmin = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return false;

    const user = await ctx.db.get(userId);
    if (!user || !user.isActive) return false;

    return user.role === "admin";
  },
});

export const canManageProjects = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return false;

    const user = await ctx.db.get(userId);
    if (!user || !user.isActive) return false;

    return user.role === "admin" || user.role === "manager";
  },
});
