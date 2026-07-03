"use client";

import { useState, useEffect, useCallback } from "react";

export type PlanTier = "free" | "entrepreneur" | "investor" | "enterprise";

export type Usage = {
  pitchesSubmitted: number;
  feedbacksViewed: number;
};

export type Feature =
  | "unlimited-pitches"
  | "grants"
  | "deck-upload"
  | "pitch-this"
  | "post-idea"
  | "unlimited-feedback-views"
  | "download-deck";

const PLAN_KEY = "investnet_plan";
const USAGE_KEY = "investnet_usage";

const TIER_RANK: Record<PlanTier, number> = {
  free: 0,
  entrepreneur: 1,
  investor: 2,
  enterprise: 3,
};

const FEATURE_MIN_TIER: Record<Feature, PlanTier> = {
  "unlimited-pitches": "entrepreneur",
  grants: "entrepreneur",
  "deck-upload": "entrepreneur",
  "pitch-this": "entrepreneur",
  "post-idea": "investor",
  "unlimited-feedback-views": "entrepreneur",
  "download-deck": "investor",
};

function readPlan(): PlanTier {
  if (typeof window === "undefined") return "free";
  return (localStorage.getItem(PLAN_KEY) as PlanTier) ?? "free";
}

function readUsage(): Usage {
  if (typeof window === "undefined") return { pitchesSubmitted: 0, feedbacksViewed: 0 };
  try {
    return JSON.parse(localStorage.getItem(USAGE_KEY) ?? "{}") as Usage;
  } catch {
    return { pitchesSubmitted: 0, feedbacksViewed: 0 };
  }
}

export function usePlan() {
  const [plan, setPlanState] = useState<PlanTier>("free");
  const [usage, setUsageState] = useState<Usage>({ pitchesSubmitted: 0, feedbacksViewed: 0 });

  useEffect(() => {
    setPlanState(readPlan());
    setUsageState(readUsage());
  }, []);

  const setPlan = useCallback((tier: PlanTier) => {
    localStorage.setItem(PLAN_KEY, tier);
    setPlanState(tier);
  }, []);

  const incrementUsage = useCallback((key: keyof Usage) => {
    const current = readUsage();
    const updated = { ...current, [key]: (current[key] ?? 0) + 1 };
    localStorage.setItem(USAGE_KEY, JSON.stringify(updated));
    setUsageState(updated);
  }, []);

  const can = useCallback(
    (feature: Feature): boolean => {
      const required = FEATURE_MIN_TIER[feature];
      return TIER_RANK[plan] >= TIER_RANK[required];
    },
    [plan]
  );

  return { plan, usage, setPlan, incrementUsage, can };
}

export const PLAN_LABELS: Record<PlanTier, string> = {
  free: "Free",
  entrepreneur: "Entrepreneur",
  investor: "Investor",
  enterprise: "Enterprise",
};

export const PLAN_COLORS: Record<PlanTier, { bg: string; text: string }> = {
  free: { bg: "#f1f5f9", text: "#64748b" },
  entrepreneur: { bg: "#eff6ff", text: "#3b82f6" },
  investor: { bg: "#f5f3ff", text: "#7c3aed" },
  enterprise: { bg: "#fef9c3", text: "#854d0e" },
};
