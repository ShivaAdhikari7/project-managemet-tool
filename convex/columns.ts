import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const addColumn = mutation({
  args: {
    name: v.string(),
    project_id: v.string(),
    created_by: v.string(),
  },
  handler: async (ctx, args) => {
    const columns = await ctx.db
      .query("columns")
      .filter((q) => q.eq(q.field("project_id"), args.project_id))
      .collect();

    const sort_order = columns.length;

    const addedColumId = await ctx.db.insert("columns", {
      ...args,
      sort_order,
    });

    const addedColumn = await ctx.db.get(addedColumId);
    return { success: true, addedColumn };
  },
});

export const getAllColumns = query({
  args: {
    project_id: v.string(),
  },
  handler: async (ctx, args) => {
    const allColumns = await ctx.db
      .query("columns")
      .filter((q) => q.eq(q.field("project_id"), args.project_id))
      .collect();

    return allColumns;
  },
});

export const deleteColumn = mutation({
  args: {
    columnId: v.id("columns"),
  },
  handler: async (ctx, { columnId }) => {
    const existingProject = await ctx.db.get(columnId);
    if (!existingProject) {
      throw new Error("Project not Found");
    }

    const tasks = await ctx.db
      .query("tasks")
      .filter((q) => q.eq(q.field("column_id"), columnId))
      .collect();

    for (const task of tasks) {
      await ctx.db.delete(task._id);
    }

    await ctx.db.delete(columnId);
    return { success: true };
  },
});

export const updateColumn = mutation({
  args: {
    columnId: v.id("columns"),
    name: v.string(),
    updated_by: v.string(),
  },
  handler: async (ctx, args) => {
    const existigProject = await ctx.db.get(args.columnId);
    if (!existigProject) {
      throw new Error("Project not found");
    }

    const { columnId, ...rest } = args;

    const params = {
      ...existigProject,
      ...rest,
    };

    await ctx.db.patch(columnId, params);

    const updatedColumn = await ctx.db.get(columnId);
    return { success: true, updatedColumn };
  },
});
