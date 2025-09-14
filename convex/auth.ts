import { convexAuth } from "@convex-dev/auth/server";
import Google from "@auth/core/providers/google";

const getAllowedUsers = () => {
  const allowedUsersEnv = process.env.ALLOWED_USERS;

  if (!allowedUsersEnv) {
    throw new Error("ALLOWED_USERS environment variable is not set");
  }

  try {
    return JSON.parse(allowedUsersEnv) as Record<string, string>;
  } catch (error) {
    throw new Error(
      "Invalid JSON format in ALLOWED_USERS environment variable"
    );
  }
};

const ALLOWED_USERS = getAllowedUsers();

console.log("Loaded allowed users:", ALLOWED_USERS);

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

      const userRole = ALLOWED_USERS[userEmail];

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
