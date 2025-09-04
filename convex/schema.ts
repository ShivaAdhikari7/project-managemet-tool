import { defineSchema, defineTable } from "convex/server";

// import { v } from "@convex-dev/auth/server";

import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,
});
