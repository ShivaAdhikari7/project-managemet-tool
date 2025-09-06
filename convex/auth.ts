import { convexAuth } from "@convex-dev/auth/server";
import Google from "@auth/core/providers/google";
import { DataModel } from "./_generated/dataModel";

const ALLOWED_USERS = {
  "shivaadhikari499@gmail.com": "admin",
  "shivaadhikari467@gmail.com": "manager",
  "imshiv97@gmail.com": "member",
} as const;

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [Google],
  callbacks: {
    async createOrUpdateUser(ctx, args) {
      const { existingUserId, profile } = args;

      const userEmail = profile.email?.toLowerCase();
      if (!userEmail || !(userEmail in ALLOWED_USERS)) {
        throw new Error(
          "Access denied. You are not authorized to use this application."
        );
      }

      const userRole = ALLOWED_USERS[userEmail as keyof typeof ALLOWED_USERS];

      if (existingUserId) {
        await ctx.db.patch(existingUserId, {
          role: userRole,
          isActive: true,
          email: profile.email,
          name: profile.name,
          image: profile.image,
          emailVerified: profile.emailVerified,
        });
        return existingUserId;
      } else {
        const userId = await ctx.db.insert("users", {
          role: userRole,
          isActive: true,
          email: profile.email!,
          name: profile.name,
          image: profile.image,
          emailVerified: profile.emailVerified,
        });
        return userId;
      }
    },
  },
});
