/**
 * API Route: Get AI mood insights from Groq
 * Called when user logs a mood - returns sentiment summary, emoji, and tip
 */
import { NextRequest, NextResponse } from "next/server";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function POST(request: NextRequest) {
  try {
    const { mood, note } = (await request.json()) as {
      mood?: string;
      note?: string;
    };

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Groq API key not configured. Add GROQ_API_KEY to .env.local" },
        { status: 500 }
      );
    }

    const prompt = `You are a supportive wellness assistant. The user just logged their mood as "${mood || "unknown"}".${note ? ` They wrote: "${note}"` : ""}

Respond in JSON only, no other text. Use this exact format:
{"summary":"One short empathetic sentence (max 15 words)","emoji":"Single relevant emoji","tip":"One practical wellness tip (max 20 words)"}`;

    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 150,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Groq API error:", err);
      return NextResponse.json(
        { error: "Failed to get insights" },
        { status: 502 }
      );
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 502 }
      );
    }

    // Parse JSON from response (handle markdown code blocks)
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : JSON.parse(content);

    return NextResponse.json({
      summary: parsed.summary || "Hope you feel better soon.",
      emoji: parsed.emoji || "💙",
      tip: parsed.tip || "Take a deep breath.",
    });
  } catch (error) {
    console.error("Insights API error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
