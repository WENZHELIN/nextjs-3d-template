"use client";

import { createOpenAI } from "@ai-sdk/openai";

// Create OpenAI provider with API key from environment
export const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Default model configurations
export const models = {
  chat: "gpt-4o-mini",
  embedding: "text-embedding-3-small",
} as const;

// Helper to check if AI is configured
export function isAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY;
}
