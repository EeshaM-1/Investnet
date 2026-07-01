import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";
import { addPitch, getPitches } from "../../lib/store";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function GET() {
  return NextResponse.json(getPitches());
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { company, tagline, problem, solution, market, traction, ask, deckName, deckData } = body;

    if (!company || !problem || !solution) {
      return NextResponse.json({ error: "company, problem, and solution are required" }, { status: 400 });
    }

    const prompt = `Startup: ${company}\nTagline: ${tagline}\nProblem: ${problem}\nSolution: ${solution}\nMarket: ${market}\nTraction: ${traction}\nFunding Ask: ${ask}`;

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

    const aiFeedback = completion.choices[0]?.message?.content || "";

    const pitch = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      company, tagline, problem, solution, market, traction, ask,
      aiFeedback,
      deckName: deckName || undefined,
      deckData: deckData || undefined,
      submittedAt: new Date().toISOString(),
    };

    addPitch(pitch);
    return NextResponse.json({ message: aiFeedback, id: pitch.id });
  } catch (error) {
    console.error("Pitch submission error:", error);
    return NextResponse.json({ error: "Failed to process pitch" }, { status: 500 });
  }
}
