// AI SDK Configuration
// Requires: feature/ai branch dependencies
//   pnpm add ai @ai-sdk/openai

import { openai } from "@ai-sdk/openai";
import { generateText, streamText } from "ai";

// Default model configuration
export const defaultModel = openai("gpt-4-turbo");

// System prompts for different use cases
export const systemPrompts = {
  portfolio: `You are a helpful assistant for a 3D portfolio website.
You can help users with:
- Understanding the 3D projects showcased
- Technical questions about Three.js, React Three Fiber, and WebGL
- General portfolio-related inquiries

Be concise and helpful.`,

  technical: `You are a technical assistant specializing in 3D web development.
You have expertise in:
- Three.js and WebGL
- React Three Fiber and Drei
- GLSL shaders
- Physics engines (Rapier)
- Performance optimization

Provide detailed technical explanations with code examples when helpful.`,

  creative: `You are a creative assistant helping with 3D art and design.
You can help with:
- Creative direction for 3D projects
- Color schemes and visual aesthetics
- Animation and interaction design
- Storytelling through 3D experiences

Be inspiring and offer creative suggestions.`,
};

// Generate a single response
export async function generateResponse(
  prompt: string,
  systemPrompt: string = systemPrompts.portfolio
) {
  const result = await generateText({
    model: defaultModel,
    system: systemPrompt,
    prompt,
  });

  return result.text;
}

// Stream a response
export async function streamResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  systemPrompt: string = systemPrompts.portfolio
) {
  const result = streamText({
    model: defaultModel,
    system: systemPrompt,
    messages,
  });

  return result;
}

// Generate embeddings for RAG (requires pgvector setup)
export async function generateEmbedding(text: string) {
  // This requires OpenAI embedding model
  // Implementation depends on your embedding strategy
  // For now, return a placeholder
  console.log("Embedding generation placeholder for:", text);
  return new Array(1536).fill(0);
}
