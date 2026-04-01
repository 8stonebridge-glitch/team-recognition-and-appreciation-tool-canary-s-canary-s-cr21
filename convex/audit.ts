import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Log an audit event. Called by all mutations that modify data.
 */
export const log = mutation({
  args: {
    action: v.string(),
    resource: v.string(),
    resourceId: v.string(),
    actorId: v.string(),
    orgId: v.string(),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx: any, args: any) => {
    await ctx.db.insert("audit_logs", {
      ...args,
      timestamp: Date.now(),
    });
  },
});

/**
 * List audit logs for an org, most recent first.
 */
export const list = query({
  args: {
    orgId: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx: any, args: any) => {
    const logs = await ctx.db
      .query("audit_logs")
      .withIndex("by_org", (q: any) => q.eq("orgId", args.orgId))
      .order("desc")
      .take(args.limit || 50);
    return logs;
  },
});
