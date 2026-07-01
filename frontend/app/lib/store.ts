export type StoredPitch = {
  id: string;
  company: string;
  tagline: string;
  problem: string;
  solution: string;
  market: string;
  traction: string;
  ask: string;
  aiFeedback: string;
  deckName?: string;
  deckData?: string;
  submittedAt: string;
};

export type InvestorIdea = {
  id: string;
  investorName: string;
  firm?: string;
  sector: string;
  ideaDescription: string;
  capitalCommitted: string;
  equitySeeking: string;
  meetingRate: string;
  postedAt: string;
};

const pitches: StoredPitch[] = [];
const investorIdeas: InvestorIdea[] = [];

export function addPitch(pitch: StoredPitch) {
  pitches.unshift(pitch);
}

export function getPitches(): StoredPitch[] {
  return pitches;
}

export function addInvestorIdea(idea: InvestorIdea) {
  investorIdeas.unshift(idea);
}

export function getInvestorIdeas(): InvestorIdea[] {
  return investorIdeas;
}
