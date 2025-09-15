import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const schema = defineSchema({
  ...authTables,
  users: defineTable({
    name: v.optional(v.string()),
    image: v.optional(v.string()),
    email: v.optional(v.string()),
    role: v.union(
      v.literal("admin"),
      v.literal("manager"),
      v.literal("member")
    ),
    isActive: v.boolean(),
  }).index("email", ["email"]),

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
    updated_by: v.optional(v.string()),
  }),

  columns: defineTable({
    name: v.string(),
    project_id: v.string(),
    sort_order: v.number(),
    created_by: v.string(),
    updated_by: v.optional(v.string()),
  }),

  tasks: defineTable({
    column_id: v.string(),
    title: v.string(),
    description: v.string(),
    assignee: v.optional(v.array(v.string())),
    end_date: v.optional(v.string()),
    start_date: v.optional(v.string()),
    priority: v.union(v.literal("P1"), v.literal("P2"), v.literal("P3")),
    sort_order: v.number(),
    created_by: v.string(),
    updated_by: v.optional(v.string()),
    attachments: v.optional(v.array(v.id("_storage"))),
  }),
  resources: defineTable({
    title: v.string(),
    url: v.string(),
    image: v.id("_storage"),
    project_id: v.string(),
    created_by: v.string(),
    created_at: v.string(),
  }).index("project_id", ["project_id"]),
  comments: defineTable({
    content: v.string(),
    task_id: v.string(),
    parent_comment_id: v.optional(v.string()),
    created_by: v.string(),
    created_at: v.string(),
    updated_at: v.optional(v.string()),
    updated_by: v.optional(v.string()),
    is_edited: v.boolean(),
  })
    .index("task_id", ["task_id"])
    .index("parent_comment_id", ["parent_comment_id"])
    .index("created_by", ["created_by"]),
});

export default schema;
