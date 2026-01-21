import { streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

// Create OpenAI provider
const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(req: Request) {
  // Check if API key is configured
  if (!process.env.OPENAI_API_KEY) {
    return new Response(
      JSON.stringify({ error: "OpenAI API key not configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const { messages, systemPrompt } = await req.json();

    const result = streamText({
      model: openai("gpt-4o-mini"),
      system:
        systemPrompt ||
        "You are a helpful assistant for a 3D portfolio website. Help users understand and interact with 3D content.",
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(JSON.stringify({ error: "Failed to process chat" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
