import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const addResource = mutation({
  args: {
    title: v.string(),
    url: v.string(),
    image: v.id("_storage"),
    project_id: v.string(),
    created_by: v.string(),
  },
  handler: async (ctx, args) => {
    const created_at = new Date().toISOString();

    const addedResourceId = await ctx.db.insert("resources", {
      ...args,
      created_at,
    });

    const addedResource = await ctx.db.get(addedResourceId);

    return { success: true, addedResource };
  },
});

export const getResourcesByProject = query({
  args: {
    project_id: v.string(),
  },
  handler: async (ctx, { project_id }) => {
    const resources = await ctx.db
      .query("resources")
      .filter((q) => q.eq(q.field("project_id"), project_id))
      .collect();

    const resourcesWithUrls = await Promise.all(
      resources.map(async (resource) => {
        const imageUrl = await ctx.storage.getUrl(resource.image);
        return {
          id: resource._id,
          title: resource.title,
          url: resource.url,
          image: imageUrl,
          project_id: resource.project_id,
          created_by: resource.created_by,
          created_at: resource.created_at,
        };
      })
    );

    return resourcesWithUrls;
  },
});

export const generateUploadUrl = mutation(async (ctx) => {
  return await ctx.storage.generateUploadUrl();
});

export const deleteResource = mutation({
  args: {
    resourceId: v.id("resources"),
  },
  handler: async (ctx, { resourceId }) => {
    const resource = await ctx.db.get(resourceId);
    if (!resource) {
      throw new Error("Resource not found");
    }

    await ctx.storage.delete(resource.image);
    await ctx.db.delete(resourceId);

    return { success: true };
  },
});
