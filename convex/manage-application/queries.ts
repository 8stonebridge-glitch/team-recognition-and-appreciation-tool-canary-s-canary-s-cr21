import { query } from "../_generated/server";
import { v } from "convex/values";

export const get = query({
  args: { orgId: v.string(), userId: v.string() },
  returns: v.union(v.object({
    _id: v.id("manage_application"),
    _creationTime: v.number(),
    orgId: v.string(),
    userId: v.string(),
    theme: v.string(),
    emailNotifications: v.boolean(),
    language: v.string(),
  }), v.null()),
  handler: async (ctx: any, args: any) => {
    const existing = await ctx.db
      .query("manage_application")
      .withIndex("by_org", (q: any) => q.eq("orgId", args.orgId))
      .filter((q: any) => q.eq(q.field("userId"), args.userId))
      .first();
    return existing || null;
  },
});
