import { action } from "./_generated/server";
import { v } from "convex/values";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: process.env.CONVEX_OPENAI_BASE_URL,
  apiKey: process.env.CONVEX_OPENAI_API_KEY,
});

export const generateVariants = action({
  args: {
    goal: v.string(),
    context: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      const { goal, context } = args;
      
      const systemPrompt = `You are an expert prompt engineer. Generate 3 distinct, optimized prompts for the given goal and context. Each prompt should use a different strategy:

1. Direct & Structured: Clear, step-by-step approach
2. Creative & Contextual: Rich context and creative framing
3. Role-based & Specific: Assign a specific role/persona

Return ONLY a JSON array of 3 strings, no other text.`;

      const userPrompt = `Goal: ${goal}\nContext: ${context}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.8,
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("No response from AI");
      }

      try {
        const variants = JSON.parse(content);
        if (!Array.isArray(variants) || variants.length !== 3) {
          throw new Error("Invalid response format");
        }
        return variants;
      } catch (parseError) {
        // Fallback: extract prompts manually if JSON parsing fails
        const lines = content.split('\n').filter(line => line.trim());
        const prompts = lines.slice(0, 3).map(line => line.replace(/^\d+\.\s*/, '').replace(/^["']|["']$/g, ''));
        return prompts.length >= 3 ? prompts.slice(0, 3) : [
          `Create a detailed ${goal} considering ${context}`,
          `As an expert, develop ${goal} with focus on ${context}`,
          `Step-by-step approach to ${goal} in the context of ${context}`
        ];
      }
    } catch (error) {
      console.error("Error generating variants:", error);
      throw new Error("Failed to generate prompt variants. Please try again.");
    }
  },
});
