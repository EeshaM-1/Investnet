"use client";

import Link from "next/link";
import { useState } from "react";
import { usePlan, type PlanTier } from "../lib/plan";

const plans = [
  {
    name: "Entrepreneur",
    price: "$49",
    monthly: 49,
    period: "/ month",
    description: "For founders actively seeking funding.",
    features: [
      "Unlimited AI pitch feedback",
      "Investor-readiness scoring",
      "Browse investor-posted ideas",
      "Pitch deck upload & sharing",
      "Grant finder tool",
      "Priority listing to verified investors",
      "Micro-equity access option (0.001% in lieu of cash)",
    ],
    cta: "Start as Entrepreneur",
    highlighted: false,
  },
  {
    name: "Investor",
    price: "$99",
    monthly: 99,
    period: "/ month",
    description: "For investors ready to deploy capital.",
    features: [
      "Post investment ideas with committed capital",
      "Browse verified startup pitches",
      "Set your own meeting rate ($100–$1,000/hr)",
      "Deal flow analytics",
      "Fully vetted entrepreneur pool",
      "Idea-to-investment pipeline",
      "Direct pitch deck access",
    ],
    cta: "Start as Investor",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$499",
    monthly: 499,
    period: "/ month",
    description: "For accelerators, VCs, and firms.",
    features: [
      "Everything in Investor",
      "Multi-seat team access",
      "Custom vetting criteria",
      "Deal flow analytics dashboard",
      "Partnership & co-investment tools",
      "Dedicated account manager",
      "API access",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

type Plan = (typeof plans)[number];

function PaymentModal({ plan, onClose, onSuccess }: { plan: Plan; onClose: () => void; onSuccess: (tier: PlanTier) => void }) {
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvc: "" });
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);

  const formatCardNumber = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits;
  };

  const isValid =
    card.name.trim().length > 1 &&
    card.number.replace(/\s/g, "").length === 16 &&
    card.expiry.replace(/\s/g, "").length === 5 &&
    card.cvc.length >= 3;

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPaid(true);
      onSuccess(plan.name.toLowerCase() as PlanTier);
    }, 1800);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "white", borderRadius: "16px", padding: "36px",
          width: "100%", maxWidth: "420px", boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
        }}
      >
        {paid ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "52px", marginBottom: "16px" }}>🎉</div>
            <h2 style={{ color: "#0f172a", margin: "0 0 8px" }}>You're on {plan.name}!</h2>
            <p style={{ color: "#64748b", margin: "0 0 24px" }}>
              {plan.monthly > 0
                ? `Your card will be charged ${plan.price}/month. Welcome aboard.`
                : "Your free plan is active. No charge — ever."}
            </p>
            <Link
              href="/dashboard?upgraded=true"
              style={{ display: "inline-block", backgroundColor: "#6366f1", color: "white", borderRadius: "8px", padding: "12px 32px", fontWeight: 600, fontSize: "15px", textDecoration: "none" }}
            >
              Start Using Investnet →
            </Link>
          </div>
        ) : (
          <>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
              <div>
                <h2 style={{ margin: "0 0 4px", color: "#0f172a", fontSize: "20px" }}>
                  {plan.monthly === 0 ? "Activate Free Plan" : `Subscribe to ${plan.name}`}
                </h2>
                <p style={{ margin: 0, color: "#64748b", fontSize: "13px" }}>{plan.description}</p>
              </div>
              <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#94a3b8", lineHeight: 1 }}>✕</button>
            </div>

            {/* Order summary */}
            <div style={{ backgroundColor: "#f8fafc", borderRadius: "10px", padding: "14px 16px", marginBottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600, color: "#0f172a", fontSize: "14px" }}>{plan.name} Plan</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>Billed {plan.monthly === 0 ? "never" : "monthly"}</div>
              </div>
              <div style={{ fontWeight: 700, color: "#6366f1", fontSize: "20px" }}>{plan.price}</div>
            </div>

            {plan.monthly === 0 ? (
              <button
                onClick={handlePay}
                style={{ width: "100%", padding: "13px", backgroundColor: "#6366f1", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, fontSize: "15px", cursor: "pointer" }}
              >
                Activate Free Plan
              </button>
            ) : (
              <>
                {/* Card fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "20px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Cardholder name</label>
                    <input
                      value={card.name}
                      onChange={(e) => setCard({ ...card, name: e.target.value })}
                      placeholder="Jane Smith"
                      style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "14px", boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Card number</label>
                    <input
                      value={card.number}
                      onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })}
                      placeholder="1234 5678 9012 3456"
                      style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "14px", boxSizing: "border-box", letterSpacing: "0.05em" }}
                    />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Expiry</label>
                      <input
                        value={card.expiry}
                        onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                        placeholder="MM / YY"
                        style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "14px", boxSizing: "border-box" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>CVC</label>
                      <input
                        value={card.cvc}
                        onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                        placeholder="123"
                        style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "14px", boxSizing: "border-box" }}
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePay}
                  disabled={!isValid || loading}
                  style={{
                    width: "100%", padding: "13px",
                    backgroundColor: !isValid || loading ? "#94a3b8" : "#6366f1",
                    color: "white", border: "none", borderRadius: "8px",
                    fontWeight: 600, fontSize: "15px",
                    cursor: !isValid || loading ? "not-allowed" : "pointer",
                    marginBottom: "12px",
                  }}
                >
                  {loading ? "Processing..." : `Pay ${plan.price} / month`}
                </button>

                <p style={{ textAlign: "center", fontSize: "12px", color: "#94a3b8", margin: 0 }}>
                  🔒 Secured with 256-bit SSL encryption
                </p>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const { plan: currentPlan, setPlan } = usePlan();

  const handleSuccess = (tier: PlanTier) => {
    setPlan(tier);
  };

  return (
    <div style={{ fontFamily: "sans-serif", minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <header style={{ backgroundColor: "#0f172a", color: "white", padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 800, letterSpacing: "-0.5px" }}>Investnet</h1>
            <p style={{ margin: 0, fontSize: "12px", color: "#6366f1", fontWeight: 600 }}>A Marketplace For Minds And Money</p>
          </Link>
        </div>
        <Link href="/" style={{ padding: "8px 20px", borderRadius: "6px", color: "#94a3b8", textDecoration: "none", fontWeight: 600 }}>
          ← Back
        </Link>
      </header>

      <main style={{ maxWidth: "1000px", margin: "60px auto", padding: "0 20px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 700, color: "#0f172a", margin: "0 0 12px" }}>Simple, transparent pricing</h2>
          <p style={{ color: "#64748b", fontSize: "16px", margin: 0 }}>One plan for entrepreneurs, one for investors. Capital meets execution.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                backgroundColor: plan.highlighted ? "#0f172a" : "white",
                color: plan.highlighted ? "white" : "#0f172a",
                borderRadius: "16px",
                padding: "36px 28px",
                boxShadow: plan.highlighted ? "0 8px 32px rgba(99,102,241,0.25)" : "0 1px 4px rgba(0,0,0,0.08)",
                border: plan.highlighted ? "2px solid #6366f1" : "1px solid #e2e8f0",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {plan.highlighted && (
                <div style={{ backgroundColor: "#6366f1", color: "white", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 10px", borderRadius: "99px", width: "fit-content", marginBottom: "16px" }}>
                  Most Popular
                </div>
              )}
              <div style={{ fontSize: "18px", fontWeight: 700, marginBottom: "4px" }}>{plan.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "8px" }}>
                <span style={{ fontSize: "40px", fontWeight: 800 }}>{plan.price}</span>
                <span style={{ fontSize: "14px", color: plan.highlighted ? "#94a3b8" : "#64748b" }}>{plan.period}</span>
              </div>
              <p style={{ fontSize: "13px", color: plan.highlighted ? "#94a3b8" : "#64748b", marginBottom: "28px", marginTop: 0 }}>{plan.description}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px", display: "flex", flexDirection: "column", gap: "10px", flexGrow: 1 }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: "8px", fontSize: "14px", color: plan.highlighted ? "#e2e8f0" : "#334155" }}>
                    <span style={{ color: "#6366f1", fontWeight: 700, flexShrink: 0 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              {currentPlan === plan.name.toLowerCase() ? (
                <div style={{ width: "100%", padding: "12px", fontSize: "15px", fontWeight: 600, backgroundColor: "#f0fdf4", color: "#16a34a", borderRadius: "8px", textAlign: "center", border: "2px solid #bbf7d0" }}>
                  ✓ Current Plan
                </div>
              ) : (
                <button
                  onClick={() => setSelectedPlan(plan)}
                  style={{
                    width: "100%", padding: "12px", fontSize: "15px", fontWeight: 600,
                    backgroundColor: plan.highlighted ? "#6366f1" : "transparent",
                    color: plan.highlighted ? "white" : "#6366f1",
                    border: plan.highlighted ? "none" : "2px solid #6366f1",
                    borderRadius: "8px", cursor: "pointer",
                  }}
                >
                  {plan.cta}
                </button>
              )}
            </div>
          ))}
        </div>

        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "13px", marginTop: "40px" }}>
          All plans include a 14-day free trial. Entrepreneurs: average revenue target $49/mo · Investors: $99/mo · Break-even at 75 investors + 100 entrepreneurs.
        </p>
      </main>

      {selectedPlan && <PaymentModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} onSuccess={handleSuccess} />}
    </div>
  );
}
