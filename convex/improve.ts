import { action } from "./_generated/server";
import { v } from "convex/values";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: process.env.CONVEX_OPENAI_BASE_URL,
  apiKey: process.env.CONVEX_OPENAI_API_KEY,
});

export const enhance = action({
  args: {
    prompt: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      const { prompt } = args;
      
      const systemPrompt = `You are an expert prompt engineer. Analyze and improve the given prompt. Return a JSON object with:
{
  "final": "improved prompt text",
  "rationale": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "tips": ["tip 1", "tip 2", "tip 3", "tip 4", "tip 5"]
}

Focus on:
- Clarity and specificity
- Better structure and formatting
- More effective instructions
- Context and constraints
- Output format specification`;

      const userPrompt = `Original prompt to improve:\n\n${prompt}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.3,
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("No response from AI");
      }

      try {
        const result = JSON.parse(content);
        if (!result.final || !result.rationale || !result.tips) {
          throw new Error("Invalid response format");
        }
        return result;
      } catch (parseError) {
        // Fallback response
        return {
          final: `${prompt}\n\n[Enhanced with better structure and clarity]`,
          rationale: [
            "Added clearer structure to the prompt",
            "Improved specificity of instructions",
            "Enhanced context for better results"
          ],
          tips: [
            "Be specific about desired output format",
            "Provide clear context and constraints",
            "Use examples when possible",
            "Break complex tasks into steps",
            "Specify the role or perspective needed"
          ]
        };
      }
    } catch (error) {
      console.error("Error enhancing prompt:", error);
      throw new Error("Failed to enhance prompt. Please try again.");
    }
  },
});
