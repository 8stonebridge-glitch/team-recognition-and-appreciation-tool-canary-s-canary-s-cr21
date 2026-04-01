import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  shoutouts: defineTable({
    createdBy: v.string(),
    orgId: v.string(),
    message: v.string(),
    recipientId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  application_settings: defineTable({
    createdBy: v.string(),
    orgId: v.string(),
    settings: v.object({
      theme: v.optional(v.string()),
      notificationsEnabled: v.boolean(),
    }),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  user_permissions: defineTable({
    createdBy: v.string(),
    orgId: v.string(),
    userId: v.string(),
    role: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  audit_logs: defineTable({
    action: v.string(),
    userId: v.string(),
    orgId: v.string(),
    resourceType: v.string(),
    resourceId: v.string(),
    details: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_org", ["orgId"]),
});
