import { NextRequest, NextResponse } from "next/server";
import { runWorkersAi, runWorkersAiVision } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, system, imageBase64, mimeType } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    let text: string;

    if (imageBase64) {
      text = await runWorkersAiVision({
        prompt,
        imageBase64,
        mimeType: mimeType || "image/jpeg",
      });
    } else {
      text = await runWorkersAi({
        prompt,
        system: system || "You are a helpful assistant.",
      });
    }

    return NextResponse.json({ text });
  } catch (error) {
    console.error("AI route error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response" },
      { status: 500 }
    );
  }
}