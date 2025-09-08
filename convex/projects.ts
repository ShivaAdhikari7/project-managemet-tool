import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";
import { toUserResponse } from "./helper";

export const addProject = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    project_manager: v.array(v.string()),
    team_members: v.array(v.string()),
    start_date: v.string(),
    end_date: v.optional(v.string()),
    project_status: v.string(),
    priority: v.string(),
    created_by: v.string(),
  },
  handler: async (ctx, args) => {
    const created_at = new Date().toISOString();
    const progress = 0;

    const endDate = args.end_date ?? "";
    const addedProjectId = await ctx.db.insert("projects", {
      ...args,
      end_date: endDate,
      created_at,
      progress,
    });

    const addedProject = await ctx.db.get(addedProjectId);

    return { success: true, addedProject };
  },
});

export const getAllProjects = query({
  handler: async (ctx) => {
    const projects = await ctx.db.query("projects").collect();
    const projectDetails = await Promise.all(
      projects.map(async (project) => {
        const populatedManagers = await Promise.all(
          project.project_manager.map(async (managerId) => {
            try {
              const manager = await ctx.db.get(managerId as Id<"users">);
              return manager ? toUserResponse(manager) : null;
            } catch (error) {
              console.warn(
                `Failed to fetch manager with ID: ${managerId}`,
                error
              );
              return null;
            }
          })
        );

        const populatedTeamMembers = await Promise.all(
          project.team_members.map(async (memberId) => {
            try {
              const member = await ctx.db.get(memberId as Id<"users">);
              return member ? toUserResponse(member) : null;
            } catch (error) {
              console.warn(
                `Failed to fetch team member with ID: ${memberId}`,
                error
              );
              return null;
            }
          })
        );

        const totalDays = Math.round(
          (new Date(project.end_date).getTime() -
            new Date(project.start_date).getTime()) /
            (1000 * 60 * 60 * 24)
        );

        const progress = Math.min(Math.max(totalDays, 1), 100);
        return {
          id: project._id,
          name: project.name,
          description: project.description,
          start_date: project.start_date,
          end_date: project.end_date,
          project_status: project.project_status,
          priority: project.priority,
          created_by: project.created_by,
          created_at: project.created_at,
          progress,
          project_manager: populatedManagers.filter(
            (manager) => manager !== null
          ),
          team_members: populatedTeamMembers.filter(
            (member) => member !== null
          ),
        };
      })
    );

    return projectDetails;
  },
});

export const deleteProject = mutation({
  args: {
    projectId: v.id("projects"),
  },
  handler: async (ctx, { projectId }) => {
    const project = await ctx.db.get(projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    const columns = await ctx.db
      .query("columns")
      .filter((q) => q.eq(q.field("project_id"), projectId))
      .collect();

    await Promise.all(
      columns.map(async (column) => {
        const tasks = await ctx.db
          .query("tasks")
          .filter((q) => q.eq(q.field("column_id"), column._id))
          .collect();

        await Promise.all(tasks.map((task) => ctx.db.delete(task._id)));

        await ctx.db.delete(column._id);
      })
    );

    await ctx.db.delete(projectId);

    return { success: true };
  },
});

export const updateProject = mutation({
  args: {
    projectId: v.id("projects"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    project_manager: v.optional(v.array(v.string())),
    team_members: v.optional(v.array(v.string())),
    start_date: v.optional(v.string()),
    end_date: v.optional(v.string()),
    project_status: v.optional(v.string()),
    priority: v.optional(v.string()),
    updated_by: v.id("users"),
    created_by: v.id("users"),
  },
  handler: async (ctx, args) => {
    const existingProject = await ctx.db.get(args.projectId);
    if (!existingProject) {
      throw new Error("Project not Found");
    }
    const { projectId, ...rest } = args;
    const params = {
      ...existingProject,
      ...rest,
    };

    await ctx.db.patch(projectId, params);
    const updatedProject = await ctx.db.get(projectId);

    return { sucess: true, updatedProject };
  },
});
