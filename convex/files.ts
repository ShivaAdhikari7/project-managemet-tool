import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const saveImage = mutation({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    return args.storageId;
  },
});

export const getAttachmentUrls = query({
  args: { storageIds: v.array(v.string()) },
  handler: async (ctx, { storageIds }) => {
    const urls = await Promise.all(
      storageIds.map(async (storageId) => {
        try {
          const url = await ctx.storage.getUrl(storageId as Id<"_storage">);
          return { storageId, url };
        } catch (err) {
          console.warn(`Failed to fetch URL for ${storageId}`, err);
          return { storageId, url: null };
        }
      })
    );
    return urls.filter((item) => item.url !== null);
  },
});
