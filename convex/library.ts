import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const save = mutation({
  args: {
    mode: v.union(v.literal("create"), v.literal("improve")),
    original: v.string(),
    variants: v.array(v.string()),
    final: v.union(v.string(), v.null()),
    tips: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    try {
      const userId = await getAuthUserId(ctx);
      
      const promptId = await ctx.db.insert("prompts", {
        userId: userId || null,
        mode: args.mode,
        original: args.original,
        variants: args.variants,
        final: args.final,
        tips: args.tips,
        createdAt: Date.now(),
      });
      
      return promptId;
    } catch (error) {
      console.error("Error saving prompt:", error);
      throw new Error("Failed to save prompt. Please try again.");
    }
  },
});

export const list = query({
  args: {
    mode: v.optional(v.union(v.literal("create"), v.literal("improve"))),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    try {
      const userId = await getAuthUserId(ctx);
      
      let results;
      
      if (args.mode) {
        results = await ctx.db
          .query("prompts")
          .withIndex("by_mode", (q) => q.eq("mode", args.mode!))
          .order("desc")
          .collect();
      } else {
        results = await ctx.db
          .query("prompts")
          .withIndex("by_created_at")
          .order("desc")
          .collect();
      }
      
      // Filter by user (including anonymous users)
      results = results.filter(prompt => prompt.userId === (userId || null));
      
      // Apply search filter if provided
      if (args.search && args.search.trim()) {
        const searchTerm = args.search.toLowerCase();
        results = results.filter(prompt => 
          prompt.original.toLowerCase().includes(searchTerm) ||
          (prompt.final && prompt.final.toLowerCase().includes(searchTerm)) ||
          prompt.variants.some(variant => variant.toLowerCase().includes(searchTerm))
        );
      }
      
      return results;
    } catch (error) {
      console.error("Error listing prompts:", error);
      return [];
    }
  },
});

export const remove = mutation({
  args: {
    id: v.id("prompts"),
  },
  handler: async (ctx, args) => {
    try {
      const userId = await getAuthUserId(ctx);
      const prompt = await ctx.db.get(args.id);
      
      if (!prompt) {
        throw new Error("Prompt not found");
      }
      
      // Check ownership
      if (prompt.userId !== (userId || null)) {
        throw new Error("Unauthorized");
      }
      
      await ctx.db.delete(args.id);
      return { success: true };
    } catch (error) {
      console.error("Error removing prompt:", error);
      throw new Error("Failed to remove prompt. Please try again.");
    }
  },
});

export const get = query({
  args: {
    id: v.id("prompts"),
  },
  handler: async (ctx, args) => {
    try {
      const userId = await getAuthUserId(ctx);
      const prompt = await ctx.db.get(args.id);
      
      if (!prompt) {
        return null;
      }
      
      // Check ownership
      if (prompt.userId !== (userId || null)) {
        return null;
      }
      
      return prompt;
    } catch (error) {
      console.error("Error getting prompt:", error);
      return null;
    }
  },
});
