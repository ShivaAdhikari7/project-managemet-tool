import { Id } from "./_generated/dataModel";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { toUserResponse } from "./helper";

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

export const getAllColumnsWithTasks = query({
  args: {
    project_id: v.string(),
  },
  handler: async (ctx, args) => {
    const allColumns = await ctx.db
      .query("columns")
      .filter((q) => q.eq(q.field("project_id"), args.project_id))
      .collect();

    const columnsWithTasks = await Promise.all(
      allColumns.map(async (column) => {
        const allTasks = await ctx.db
          .query("tasks")
          .filter((q) => q.eq(q.field("column_id"), column._id))
          .collect();

        const tasksWithAssignees = await Promise.all(
          allTasks.map(async (task) => {
            const populatedAssignees = await Promise.all(
              (task.assignee ?? []).map(async (userId) => {
                try {
                  const assignee = await ctx.db.get(userId as Id<"users">);
                  return assignee ? toUserResponse(assignee) : null;
                } catch (err) {
                  console.warn(`Failed to fetch user with Id ${userId}`, err);
                  return null;
                }
              })
            );

            const attachmentUrls = await Promise.all(
              (task.attachments ?? []).map(async (storageId) => {
                try {
                  return await ctx.storage.getUrl(storageId as Id<"_storage">);
                } catch (err) {
                  console.warn(`Failed to fetch attachment ${storageId}`, err);
                  return null;
                }
              })
            );

            return {
              id: task._id.toString(),
              column_id: task.column_id,
              title: task.title,
              description: task.description,
              descriptionSummary: task.descriptionSummary,
              assignee: populatedAssignees,
              priority: task.priority,
              start_date: task.start_date ?? null,
              end_date: task.end_date ?? null,
              sort_order: task.sort_order,
              created_at: task._creationTime.toString() ?? null,
              created_by: task.created_by ?? null,
              attachments: attachmentUrls.filter(Boolean),
            };
          })
        );
        const { _id, ...rest } = column;

        return {
          ...rest,
          created_at: column._creationTime.toString(),
          id: column._id.toString(),
          tasks: tasksWithAssignees,
        };
      })
    );

    console.log(columnsWithTasks);

    return columnsWithTasks;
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
