import { mutation } from "../_generated/server";
import { v } from "convex/values";


export const create = mutation({
  args: {
    orgId: v.string(),
    createdBy: v.string(),
    message: v.string(),
  },
  returns: v.id("create_shoutout"),
  handler: async (ctx: any, args: any) => {
    const now = Date.now();
    return await ctx.db.insert("create_shoutout", {
      orgId: args.orgId,
      createdBy: args.createdBy,
      message: args.message,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const updateStatus = mutation({
  args: {
    shoutoutId: v.id("create_shoutout"),
    orgId: v.string(),
    status: v.string(),
  },
  returns: v.null(),
  handler: async (ctx: any, args: any) => {
    const shoutout = await ctx.db.get("create_shoutout", args.shoutoutId);
    if (!shoutout || shoutout.orgId !== args.orgId) {
      throw new Error("Unauthorized or shoutout not found");
    }
    await ctx.db.patch("create_shoutout", args.shoutoutId, {
      status: args.status,
      updatedAt: Date.now(),
    });
  },
});
