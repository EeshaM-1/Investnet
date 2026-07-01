import { NextRequest, NextResponse } from "next/server";
import { addInvestorIdea, getInvestorIdeas } from "../../lib/store";

export async function GET() {
  return NextResponse.json(getInvestorIdeas());
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { investorName, firm, sector, ideaDescription, capitalCommitted, equitySeeking, meetingRate } = body;

    if (!investorName || !sector || !ideaDescription || !capitalCommitted || !meetingRate) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const idea = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      investorName,
      firm: firm || undefined,
      sector,
      ideaDescription,
      capitalCommitted,
      equitySeeking: equitySeeking || "Negotiable",
      meetingRate,
      postedAt: new Date().toISOString(),
    };

    addInvestorIdea(idea);
    return NextResponse.json(idea);
  } catch (error) {
    console.error("Investor idea error:", error);
    return NextResponse.json({ error: "Failed to post idea" }, { status: 500 });
  }
}
