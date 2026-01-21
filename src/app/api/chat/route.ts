import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { createClient } from "@/lib/supabase/server";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    // Optional: Check authentication
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Uncomment to require authentication
    // if (!user) {
    //   return new Response("Unauthorized", { status: 401 });
    // }

    const { messages } = await request.json();

    const result = streamText({
      model: openai("gpt-4-turbo"),
      system: `You are a helpful assistant for a 3D portfolio website.
You can help users with:
- Understanding the 3D projects showcased
- Technical questions about Three.js, React Three Fiber, and WebGL
- General portfolio-related inquiries

Be concise and helpful.`,
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
