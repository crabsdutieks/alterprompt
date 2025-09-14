import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  prompts: defineTable({
    userId: v.union(v.string(), v.null()),
    mode: v.union(v.literal("create"), v.literal("improve")),
    original: v.string(),
    variants: v.array(v.string()),
    final: v.union(v.string(), v.null()),
    tips: v.array(v.string()),
    createdAt: v.number(),
  })
    .index("by_created_at", ["createdAt"])
    .index("by_mode", ["mode"])
    .index("by_user_and_created_at", ["userId", "createdAt"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
