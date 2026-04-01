import { mutation } from "../_generated/server";
import { v } from "convex/values";

export const save = mutation({
  args: {
    orgId: v.string(),
    userId: v.string(),
    theme: v.string(),
    emailNotifications: v.boolean(),
    language: v.string(),
  },
  returns: v.id("manage_application"),
  handler: async (ctx: any, args: any) => {
    const existing = await ctx.db
      .query("manage_application")
      .withIndex("by_org", (q: any) => q.eq("orgId", args.orgId))
      .filter((q: any) => q.eq(q.field("userId"), args.userId))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        ...args,
        updatedAt: Date.now(),
      });
      return existing._id;
    }

    return await ctx.db.insert("manage_application", {
      ...args,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});
