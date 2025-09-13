import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { Id } from "./_generated/dataModel";
import { toUserResponse } from "./helper";

export const createComment = mutation({
  args: {
    content: v.string(),
    task_id: v.string(),
    parent_comment_id: v.optional(v.string()),
    created_by: v.id("users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("comments", {
      content: args.content,
      task_id: args.task_id,
      parent_comment_id: args.parent_comment_id,
      created_at: new Date().toISOString(),
      created_by: args.created_by,
      is_edited: false,
    });
  },
});

export const getTaskComments = query({
  args: { task_id: v.string() },
  handler: async (ctx, args) => {
    console.log(args.task_id);
    const comments = await ctx.db
      .query("comments")
      .withIndex("task_id", (q) => q.eq("task_id", args.task_id))
      .collect();

    const commentsWithUsers = await Promise.all(
      comments.map(async (comment) => {
        const user = await ctx.db.get(comment.created_by as Id<"users">);
        const updatedByUser = comment.updated_by
          ? await ctx.db.get(comment.updated_by as Id<"users">)
          : null;

        return {
          ...comment,
          user: toUserResponse(user!),
          updated_by: updatedByUser ? toUserResponse(updatedByUser) : null,
        };
      })
    );

    const mainComments = commentsWithUsers.filter((c) => !c.parent_comment_id);
    const replies = commentsWithUsers.filter((c) => c.parent_comment_id);

    const threads = mainComments.map((comment) => ({
      ...comment,
      replies: replies
        .filter((reply) => reply.parent_comment_id === comment._id)
        .sort(
          (a, b) =>
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        ),
    }));

    return threads.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  },
});

export const updateComment = mutation({
  args: {
    commentId: v.id("comments"),
    content: v.string(),
    userId: v.string(),
    isEdited: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const comment = await ctx.db.get(args.commentId);
    if (!comment) throw new Error("No comment found");

    if (comment.created_by !== args.userId) {
      throw new Error("Not authorized to edit this comment ");
    }

    await ctx.db.patch(args.commentId, {
      content: args.content,
      updated_at: new Date().toISOString(),
      is_edited: true,
    });
    return { sucess: true };
  },
});

export const deleteComment = mutation({
  args: { commentId: v.id("comments"), userId: v.string() },
  handler: async (ctx, args) => {
    const comment = await ctx.db.get(args.commentId);
    if (!comment) throw new Error("Comment not found");

    if (comment.created_by !== args.userId) {
      throw new Error("Not authorized to delete this comment");
    }

    await ctx.db.delete(args.commentId);

    return { sucess: true };
  },
});
