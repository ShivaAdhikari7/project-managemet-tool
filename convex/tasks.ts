import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

import { Id } from "./_generated/dataModel";
import { toUserResponse } from "./helper";

export const addTask = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    assignee: v.optional(v.array(v.string())),
    column_id: v.string(),
    start_date: v.optional(v.string()),
    end_date: v.optional(v.string()),
    created_by: v.string(),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    sort_order: v.number(),
    attachments: v.optional(v.array(v.id("_storage"))),
  },
  handler: async (ctx, args) => {
    const columnData = await ctx.db
      .query("columns")
      .filter((q) => q.eq(q.field("_id"), args.column_id))
      .collect();

    const addedTaskId = await ctx.db.insert("tasks", {
      ...args,
      sort_order: columnData.length,
    });

    const addedTask = await ctx.db.get(addedTaskId);

    return { success: true, addedTask };
  },
});

export const getAllColumnsTask = query({
  args: {
    column_id: v.string(),
  },
  handler: async (ctx, args) => {
    const allTasks = await ctx.db
      .query("tasks")
      .filter((q) => q.eq(q.field("column_id"), args.column_id))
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
          task.attachments ??
            [].map(async (storageId) => {
              try {
                const url = await ctx.storage.getUrl(
                  storageId as Id<"_storage">
                );
                return { id: storageId, url };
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
          assignee: populatedAssignees,
          priority: task.priority,
          start_date: task.start_date ?? null,
          end_date: task.end_date ?? null,
          sort_order: task.sort_order,
          created_at: task._creationTime ? new Date(task._creationTime) : null,
          created_by: task.created_by ?? null,
          attachments: attachmentUrls.filter(Boolean),
        };
      })
    );

    return tasksWithAssignees;
  },
});

export const updateTask = mutation({
  args: {
    taskId: v.id("tasks"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    assignee: v.optional(v.array(v.string())),
    start_date: v.optional(v.string()),
    end_date: v.optional(v.string()),
    column_id: v.optional(v.id("columns")),
    sort_order: v.optional(v.number()),
    created_by: v.optional(v.id("users")),
    priority: v.optional(
      v.union(v.literal("low"), v.literal("medium"), v.literal("high"))
    ),
    updated_by: v.optional(v.id("users")),
    attachments: v.optional(v.array(v.id("_storage"))),
  },
  handler: async (ctx, args) => {
    const existingTask = await ctx.db.get(args.taskId as Id<"tasks">);
    if (!existingTask) {
      throw new Error("Task data not found");
    }

    const { taskId, ...rest } = args;

    await ctx.db.patch(taskId, {
      ...rest,
    });

    return { success: true };
  },
});

export const deleteTask = mutation({
  args: {
    taskId: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    const taskData = await ctx.db.get(args.taskId);
    if (!taskData) {
      throw new Error("No task data found");
    }

    await ctx.db.delete(args.taskId);
    return { success: true };
  },
});

export const moveTask = mutation({
  args: {
    taskId: v.string(),
    newColumnId: v.string(),
    newOrder: v.number(),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId as Id<"tasks">);
    if (!task) {
      throw new Error("Task not found");
    }

    await ctx.db.patch(args.taskId as Id<"tasks">, {
      column_id: args.newColumnId,
      sort_order: args.newOrder,
    });
  },
});

export const updateTaskAttachments = mutation({
  args: {
    taskId: v.string(),
    attachments: v.array(v.string()),
  },
  handler: async (ctx, { taskId, attachments }) => {
    const task = await ctx.db.get(taskId as Id<"tasks">);
    if (!task) {
      throw new Error("Task not found");
    }

    await ctx.db.patch(taskId as Id<"tasks">, {
      attachments: attachments as Id<"_storage">[],
    });

    return { success: true };
  },
});

export const getFilteredTasks = query({
  args: {
    column_id: v.optional(v.string()),
    assignee: v.optional(v.array(v.string())),
    start_date: v.optional(v.string()),
    end_date: v.optional(v.string()),
    priority: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let tasksQuery = ctx.db.query("tasks");

    if (args.column_id) {
      tasksQuery = tasksQuery.filter((q) =>
        q.eq(q.field("column_id"), args.column_id)
      );
    }

    if (args.priority) {
      tasksQuery = tasksQuery.filter((q) =>
        q.eq(q.field("priority"), args.priority)
      );
    }

    let allTasks = await tasksQuery.collect();

    if (args.assignee && args.assignee.length > 0) {
      allTasks = allTasks.filter((task) => {
        if (!task.assignee || task.assignee.length === 0) return false;
        return task.assignee.some((userId) => args.assignee!.includes(userId));
      });
    }

    if (args.start_date || args.end_date) {
      allTasks = allTasks.filter((task) => {
        let matchesDateFilter = true;

        if (args.start_date && task.start_date) {
          const taskStartDate = new Date(task.start_date);
          const filterStartDate = new Date(args.start_date);
          matchesDateFilter =
            matchesDateFilter && taskStartDate >= filterStartDate;
        }

        if (args.end_date && task.end_date) {
          const taskEndDate = new Date(task.end_date);
          const filterEndDate = new Date(args.end_date);
          matchesDateFilter = matchesDateFilter && taskEndDate <= filterEndDate;
        }

        return matchesDateFilter;
      });
    }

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
              const url = await ctx.storage.getUrl(storageId as Id<"_storage">);
              return { id: storageId, url };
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
          assignee: populatedAssignees.filter(Boolean),
          priority: task.priority,
          start_date: task.start_date ?? null,
          end_date: task.end_date ?? null,
          sort_order: task.sort_order,
          created_at: task._creationTime ?? null,
          created_by: task.created_by ?? null,
          attachments: attachmentUrls.filter(Boolean),
        };
      })
    );

    return tasksWithAssignees.sort((a, b) => a.sort_order - b.sort_order);
  },
});
