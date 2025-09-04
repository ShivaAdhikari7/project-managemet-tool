import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getCurrentUser = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      return;
    }

    const user = await ctx.db.get(userId);

    if (!user) return null;

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      imageUrl: user.image,
      createdAt: user._creationTime,
    };
  },
});
