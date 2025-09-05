import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";

import { toUserResponse } from "./helper";

export const getCurrentUser = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      return;
    }

    const user = await ctx.db.get(userId);

    if (!user) return null;

    return toUserResponse(user);
  },
});

export const getAllUsers = query({
  handler: async (ctx) => {
    const allUsers = await ctx.db.query("users").collect();
    return allUsers.map(toUserResponse);
  },
});

export const getUserById = query({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.id);
    return user ? toUserResponse(user) : null;
  },
});
