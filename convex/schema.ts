import { defineSchema, defineTable } from "convex/server";

import { v } from "convex/values";

import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,
  projects: defineTable({
    name: v.string(),
    description: v.string(),
    project_manager: v.array(v.string()),
    team_members: v.array(v.string()),
    start_date: v.string(),
    end_date: v.string(),
    project_status: v.string(),
    priority: v.string(),
    created_by: v.string(),
    created_at: v.string(),
    progress: v.number(),
  }),
});
