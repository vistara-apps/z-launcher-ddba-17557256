
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function POST(request: NextRequest) {
  try {
    const { idea } = await request.json();

    if (!idea) {
      return NextResponse.json({ error: "App idea is required" }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: `You are an expert Base Mini App developer. Generate a complete, functional Base Mini App based on the user's idea.

Return a JSON object with:
- name: A catchy app name
- description: Brief description of what the app does
- code: Complete Next.js React component code for a Base Mini App

The code should:
- Be a complete React component with "use client" directive
- Use Tailwind CSS for styling
- Include OnchainKit imports when relevant
- Be production-ready and deployable
- Follow Base Mini App best practices
- Be self-contained in a single component

Keep it simple but functional. Focus on the core feature of the idea.`,
        },
        {
          role: "user",
          content: `Create a Base Mini App for: ${idea}`,
        },
      ],
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error("No response from AI");
    }

    // Parse the JSON response
    const generatedApp = JSON.parse(response);

    return NextResponse.json(generatedApp);
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate app" },
      { status: 500 }
    );
  }
}
