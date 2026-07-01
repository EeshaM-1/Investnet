import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are an expert startup advisor and investor analyst. 
When a startup submits their pitch, provide structured feedback covering:
1. Problem & Solution clarity
2. Market opportunity
3. Business model viability
4. Team & execution risk
5. Overall investor readiness score (1-10)
Be direct, constructive, and specific. Format your response clearly with these sections.`,
        },
        { role: "user", content: prompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
    });

    const message = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ message });
  } catch (error) {
    console.error("Groq API error:", error);
    return NextResponse.json({ error: "Failed to get AI feedback" }, { status: 500 });
  }
}