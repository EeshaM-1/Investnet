import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const { company, problem, solution, market } = await request.json();

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are a grant research specialist. Given a startup's details, suggest 5 relevant grants, government programs, or non-dilutive funding opportunities.
For each grant include:
- **Grant name** and issuing body
- Eligibility summary
- Typical award amount
- Where to apply (general URL or program name)

Be specific and realistic. Note that startups should verify current availability as programs change.`,
        },
        {
          role: "user",
          content: `Find grants for this startup:\nCompany: ${company}\nProblem: ${problem}\nSolution: ${solution}\nMarket: ${market}`,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
    });

    const grants = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ grants });
  } catch (error) {
    console.error("Grants API error:", error);
    return NextResponse.json({ error: "Failed to fetch grants" }, { status: 500 });
  }
}
