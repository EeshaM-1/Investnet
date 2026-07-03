"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { usePlan, PLAN_LABELS, PLAN_COLORS } from "../lib/plan";

type StoredPitch = {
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

type InvestorIdea = {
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

const SECTORS = [
  "AI / Machine Learning", "Fintech", "HealthTech", "EdTech", "SaaS / B2B",
  "Consumer Apps", "E-commerce", "CleanTech", "Biotech", "Real Estate Tech",
  "Logistics", "Cybersecurity", "Other",
];

function UpgradePrompt({ message, requiredPlan = "Entrepreneur" }: { message: string; requiredPlan?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", backgroundColor: "#fef9c3", borderRadius: "8px", border: "1px solid #fde68a" }}>
      <span style={{ fontSize: "15px" }}>🔒</span>
      <span style={{ fontSize: "13px", color: "#92400e", flex: 1 }}>{message}</span>
      <Link href="/pricing" style={{ fontSize: "12px", fontWeight: 700, color: "#7c3aed", textDecoration: "none", whiteSpace: "nowrap", padding: "4px 10px", backgroundColor: "#f5f3ff", borderRadius: "6px" }}>
        Upgrade to {requiredPlan} →
      </Link>
    </div>
  );
}

function LockedButton({ label, requiredPlan = "Entrepreneur", style: extraStyle }: { label: string; requiredPlan?: string; style?: React.CSSProperties }) {
  return (
    <Link href="/pricing" style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "9px 16px", fontSize: "13px", fontWeight: 600, backgroundColor: "#f1f5f9", color: "#94a3b8", borderRadius: "8px", textDecoration: "none", border: "1px dashed #cbd5e1", ...extraStyle }}>
      🔒 {label} <span style={{ fontSize: "11px", color: "#7c3aed" }}>({requiredPlan})</span>
    </Link>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Dashboard />
    </Suspense>
  );
}

function Dashboard() {
  const { plan, usage, can, incrementUsage } = usePlan();
  const searchParams = useSearchParams();
  const [upgradedBanner, setUpgradedBanner] = useState(false);

  const [activeTab, setActiveTab] = useState<"startup" | "investor">("startup");
  const [startupSubTab, setStartupSubTab] = useState<"submit" | "browse">("submit");
  const [investorSubTab, setInvestorSubTab] = useState<"browse" | "post">("browse");

  const [pitch, setPitch] = useState({ company: "", tagline: "", problem: "", solution: "", market: "", traction: "", ask: "" });
  const [deckFile, setDeckFile] = useState<File | null>(null);
  const [aiFeedback, setAiFeedback] = useState("");
  const [grants, setGrants] = useState("");
  const [loading, setLoading] = useState(false);
  const [grantsLoading, setGrantsLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [ideaForm, setIdeaForm] = useState({ investorName: "", firm: "", sector: "", ideaDescription: "", capitalCommitted: "", equitySeeking: "", meetingRate: "" });
  const [ideaLoading, setIdeaLoading] = useState(false);
  const [ideaError, setIdeaError] = useState("");
  const [ideaSubmitted, setIdeaSubmitted] = useState(false);

  const [pitches, setPitches] = useState<StoredPitch[]>([]);
  const [investorIdeas, setInvestorIdeas] = useState<InvestorIdea[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get("upgraded") === "true") {
      setUpgradedBanner(true);
      setTimeout(() => setUpgradedBanner(false), 5000);
    }
  }, [searchParams]);

  useEffect(() => {
    if (activeTab === "investor") fetchPitches();
    if (activeTab === "startup" && startupSubTab === "browse") fetchInvestorIdeas();
  }, [activeTab, startupSubTab]);

  const fetchPitches = async () => {
    const res = await fetch("/api/pitches");
    if (res.ok) setPitches(await res.json());
  };

  const fetchInvestorIdeas = async () => {
    const res = await fetch("/api/investor-ideas");
    if (res.ok) setInvestorIdeas(await res.json());
  };

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setAiFeedback("");
    setGrants("");

    let deckName: string | undefined;
    let deckData: string | undefined;
    if (deckFile && can("deck-upload")) {
      deckName = deckFile.name;
      deckData = await toBase64(deckFile);
    }

    try {
      const res = await fetch("/api/pitches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...pitch, deckName, deckData }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Something went wrong");
      else {
        setAiFeedback(data.message);
        setSubmitted(true);
        incrementUsage("pitchesSubmitted");
      }
    } catch {
      setError("Failed to connect to AI");
    } finally {
      setLoading(false);
    }
  };

  const handleFindGrants = async () => {
    setGrantsLoading(true);
    setGrants("");
    try {
      const res = await fetch("/api/grants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company: pitch.company, problem: pitch.problem, solution: pitch.solution, market: pitch.market }),
      });
      const data = await res.json();
      if (res.ok) setGrants(data.grants);
    } catch {
      setGrants("Failed to load grants. Please try again.");
    } finally {
      setGrantsLoading(false);
    }
  };

  const handlePostIdea = async () => {
    setIdeaLoading(true);
    setIdeaError("");
    try {
      const res = await fetch("/api/investor-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ideaForm),
      });
      const data = await res.json();
      if (!res.ok) setIdeaError(data.error || "Failed to post idea");
      else {
        setIdeaSubmitted(true);
        setIdeaForm({ investorName: "", firm: "", sector: "", ideaDescription: "", capitalCommitted: "", equitySeeking: "", meetingRate: "" });
      }
    } catch {
      setIdeaError("Failed to connect. Please try again.");
    } finally {
      setIdeaLoading(false);
    }
  };

  const handleViewFeedback = (id: string) => {
    if (expandedId === id) { setExpandedId(null); return; }
    if (!can("unlimited-feedback-views") && usage.feedbacksViewed >= 1) return;
    setExpandedId(id);
    if (!can("unlimited-feedback-views")) incrementUsage("feedbacksViewed");
  };

  const pitchToIdea = (idea: InvestorIdea) => {
    setPitch((p) => ({ ...p, market: idea.sector, ask: idea.capitalCommitted }));
    setStartupSubTab("submit");
  };

  const isFormValid = pitch.company && pitch.problem && pitch.solution;
  const freePitchExhausted = !can("unlimited-pitches") && usage.pitchesSubmitted >= 1;
  const isIdeaValid = ideaForm.investorName && ideaForm.sector && ideaForm.ideaDescription && ideaForm.capitalCommitted && ideaForm.meetingRate;
  const planColor = PLAN_COLORS[plan];

  return (
    <div style={{ fontFamily: "sans-serif", minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      {upgradedBanner && (
        <div style={{ backgroundColor: "#f0fdf4", borderBottom: "1px solid #bbf7d0", padding: "10px 40px", textAlign: "center", fontSize: "14px", color: "#15803d", fontWeight: 600 }}>
          🎉 Plan activated! All your features are now unlocked.
        </div>
      )}

      <header style={{ backgroundColor: "#0f172a", color: "white", padding: "18px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 800, letterSpacing: "-0.5px" }}>Investnet</h1>
            <p style={{ margin: 0, fontSize: "12px", color: "#6366f1", fontWeight: 600 }}>A Marketplace For Minds And Money</p>
          </Link>
          <Link href="/pricing" style={{ fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "99px", backgroundColor: planColor.bg, color: planColor.text, textDecoration: "none", letterSpacing: "0.03em" }}>
            {PLAN_LABELS[plan]}
          </Link>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <Link href="/pricing" style={{ padding: "7px 18px", borderRadius: "6px", color: "#94a3b8", textDecoration: "none", fontWeight: 600, fontSize: "13px" }}>Pricing</Link>
          <button onClick={() => setActiveTab("startup")} style={{ padding: "8px 20px", borderRadius: "6px", border: "none", cursor: "pointer", backgroundColor: activeTab === "startup" ? "#6366f1" : "rgba(255,255,255,0.07)", color: activeTab === "startup" ? "white" : "#94a3b8", fontWeight: 600, fontSize: "14px" }}>
            I&apos;m a Startup
          </button>
          <button onClick={() => setActiveTab("investor")} style={{ padding: "8px 20px", borderRadius: "6px", border: "none", cursor: "pointer", backgroundColor: activeTab === "investor" ? "#6366f1" : "rgba(255,255,255,0.07)", color: activeTab === "investor" ? "white" : "#94a3b8", fontWeight: 600, fontSize: "14px" }}>
            I&apos;m an Investor
          </button>
        </div>
      </header>

      <div style={{ backgroundColor: "#1e293b", color: "#94a3b8", padding: "10px 40px", display: "flex", gap: "40px", justifyContent: "center", fontSize: "12px", flexWrap: "wrap" }}>
        <span><strong style={{ color: "#f87171" }}>82%</strong> of startups fail due to lack of funding</span>
        <span>·</span>
        <span><strong style={{ color: "#fb923c" }}>53%</strong> of investors can&apos;t find opportunities that align with their values</span>
        <span>·</span>
        <span>Cold outreach converts at <strong style={{ color: "#facc15" }}>&lt;1%</strong> — Investnet targets <strong style={{ color: "#4ade80" }}>10%</strong> meeting-to-investment</span>
      </div>

      <main style={{ maxWidth: "860px", margin: "40px auto", padding: "0 20px" }}>
        {activeTab === "startup" && (
          <>
            <div style={{ display: "flex", gap: "4px", marginBottom: "28px", backgroundColor: "white", padding: "4px", borderRadius: "10px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", width: "fit-content" }}>
              <button onClick={() => setStartupSubTab("submit")} style={{ padding: "8px 22px", borderRadius: "7px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "14px", backgroundColor: startupSubTab === "submit" ? "#6366f1" : "transparent", color: startupSubTab === "submit" ? "white" : "#64748b" }}>Submit Your Pitch</button>
              <button onClick={() => { setStartupSubTab("browse"); fetchInvestorIdeas(); }} style={{ padding: "8px 22px", borderRadius: "7px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "14px", backgroundColor: startupSubTab === "browse" ? "#6366f1" : "transparent", color: startupSubTab === "browse" ? "white" : "#64748b" }}>Browse Investor Ideas</button>
            </div>

            {startupSubTab === "submit" && (
              <>
                <div style={{ marginBottom: "24px" }}>
                  <h2 style={{ fontSize: "26px", fontWeight: 700, color: "#0f172a", margin: "0 0 6px" }}>Submit Your Pitch</h2>
                  <p style={{ color: "#64748b", margin: 0 }}>{freePitchExhausted ? "You've used your 1 free pitch submission." : "Get AI feedback and connect with verified investors on Investnet."}</p>
                </div>

                {freePitchExhausted && (
                  <div style={{ marginBottom: "24px", padding: "16px 20px", backgroundColor: "#fef9c3", borderRadius: "10px", border: "1px solid #fde68a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
                    <div>
                      <div style={{ fontWeight: 700, color: "#92400e", marginBottom: "2px" }}>You&apos;ve used your free pitch</div>
                      <div style={{ fontSize: "13px", color: "#a16207" }}>Upgrade to Entrepreneur for unlimited AI feedback, grants, and deck uploads.</div>
                    </div>
                    <Link href="/pricing" style={{ padding: "10px 20px", backgroundColor: "#6366f1", color: "white", borderRadius: "8px", textDecoration: "none", fontWeight: 700, fontSize: "14px", whiteSpace: "nowrap" }}>Upgrade Now →</Link>
                  </div>
                )}

                <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "32px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", opacity: freePitchExhausted ? 0.5 : 1, pointerEvents: freePitchExhausted ? "none" : "auto" }}>
                  {[
                    { key: "company", label: "Company Name", placeholder: "e.g. Acme Inc." },
                    { key: "tagline", label: "One-line Tagline", placeholder: "e.g. Airbnb for dog walks" },
                    { key: "problem", label: "Problem You're Solving", placeholder: "What pain point exists?" },
                    { key: "solution", label: "Your Solution", placeholder: "How do you solve it?" },
                    { key: "market", label: "Market Size & Opportunity", placeholder: "TAM, SAM, SOM or target customer" },
                    { key: "traction", label: "Traction / Progress", placeholder: "Revenue, users, pilots, partnerships..." },
                    { key: "ask", label: "Funding Ask", placeholder: "e.g. $500K seed round for 18 months runway" },
                  ].map(({ key, label, placeholder }) => (
                    <div key={key} style={{ marginBottom: "18px" }}>
                      <label style={{ display: "block", fontWeight: 600, marginBottom: "5px", color: "#334155", fontSize: "14px" }}>{label}</label>
                      <textarea value={pitch[key as keyof typeof pitch]} onChange={(e) => setPitch({ ...pitch, [key]: e.target.value })} placeholder={placeholder} rows={key === "company" || key === "tagline" || key === "ask" ? 1 : 3} style={{ width: "100%", padding: "10px 12px", fontSize: "14px", borderRadius: "8px", border: "1px solid #e2e8f0", resize: "vertical", boxSizing: "border-box", color: "#0f172a" }} />
                    </div>
                  ))}

                  <div style={{ marginBottom: "24px" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "5px", color: "#334155", fontSize: "14px" }}>
                      Pitch Deck {!can("deck-upload") && <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 400 }}>(Entrepreneur plan required)</span>}
                    </label>
                    {can("deck-upload") ? (
                      <>
                        <div onClick={() => fileInputRef.current?.click()} style={{ border: "2px dashed #e2e8f0", borderRadius: "8px", padding: "18px", textAlign: "center", cursor: "pointer", backgroundColor: "#f8fafc" }} onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#6366f1")} onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#e2e8f0")}>
                          {deckFile ? (
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                              <span>📄</span>
                              <span style={{ fontWeight: 600, color: "#0f172a", fontSize: "14px" }}>{deckFile.name}</span>
                              <button onClick={(e) => { e.stopPropagation(); setDeckFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "16px" }}>✕</button>
                            </div>
                          ) : (
                            <div>
                              <div style={{ fontSize: "24px", marginBottom: "4px" }}>📎</div>
                              <div style={{ fontSize: "13px", color: "#64748b" }}>Click to upload pitch deck</div>
                              <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>PDF, PPTX, or DOCX</div>
                            </div>
                          )}
                        </div>
                        <input ref={fileInputRef} type="file" accept=".pdf,.pptx,.docx" style={{ display: "none" }} onChange={(e) => setDeckFile(e.target.files?.[0] ?? null)} />
                      </>
                    ) : (
                      <div style={{ border: "2px dashed #e2e8f0", borderRadius: "8px", padding: "18px", backgroundColor: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                        <span style={{ fontSize: "20px" }}>🔒</span>
                        <span style={{ fontSize: "13px", color: "#94a3b8" }}>Pitch deck upload requires Entrepreneur plan</span>
                        <Link href="/pricing" style={{ fontSize: "12px", fontWeight: 700, color: "#6366f1", textDecoration: "none" }}>Upgrade →</Link>
                      </div>
                    )}
                  </div>

                  <button onClick={handleSubmit} disabled={loading || !isFormValid} style={{ width: "100%", padding: "12px", fontSize: "15px", fontWeight: 700, backgroundColor: loading || !isFormValid ? "#94a3b8" : "#6366f1", color: "white", border: "none", borderRadius: "8px", cursor: loading || !isFormValid ? "not-allowed" : "pointer" }}>
                    {loading ? "Getting AI Feedback..." : "Get AI Feedback & Submit to Investnet"}
                  </button>
                </div>

                {error && <div style={{ marginTop: "16px", padding: "12px 16px", backgroundColor: "#fee2e2", borderRadius: "8px", color: "#dc2626" }}><strong>Error:</strong> {error}</div>}

                {aiFeedback && (
                  <div style={{ marginTop: "24px", backgroundColor: "white", borderRadius: "12px", padding: "32px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                      <div style={{ width: "32px", height: "32px", backgroundColor: "#6366f1", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "12px" }}>AI</div>
                      <h3 style={{ margin: 0, color: "#0f172a" }}>AI Investor Feedback</h3>
                    </div>
                    <div style={{ lineHeight: "1.7", color: "#334155" }}><ReactMarkdown>{aiFeedback}</ReactMarkdown></div>
                    {submitted && <div style={{ marginTop: "16px", padding: "12px 16px", backgroundColor: "#f0fdf4", borderRadius: "8px", color: "#16a34a", fontWeight: 600 }}>✓ Your pitch is now live and visible to verified investors on Investnet.</div>}

                    <div style={{ marginTop: "24px", borderTop: "1px solid #f1f5f9", paddingTop: "24px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: grants ? "16px" : 0 }}>
                        <div>
                          <h3 style={{ margin: "0 0 3px", color: "#0f172a", fontSize: "15px" }}>Relevant Grants & Funding</h3>
                          <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>AI-suggested non-dilutive funding opportunities.</p>
                        </div>
                        {can("grants") ? (
                          <button onClick={handleFindGrants} disabled={grantsLoading} style={{ padding: "8px 16px", fontSize: "13px", fontWeight: 600, backgroundColor: grantsLoading ? "#f1f5f9" : "#0f172a", color: grantsLoading ? "#94a3b8" : "white", border: "none", borderRadius: "8px", cursor: grantsLoading ? "not-allowed" : "pointer", flexShrink: 0, marginLeft: "16px" }}>
                            {grantsLoading ? "Searching..." : grants ? "Refresh" : "Find Grants"}
                          </button>
                        ) : (
                          <LockedButton label="Find Grants" style={{ marginLeft: "16px" }} />
                        )}
                      </div>
                      {!can("grants") && <div style={{ marginTop: "12px" }}><UpgradePrompt message="Unlock the grant finder to discover non-dilutive funding opportunities tailored to your startup." /></div>}
                      {grants && <div style={{ backgroundColor: "#f8fafc", borderRadius: "8px", padding: "18px", lineHeight: "1.7", color: "#334155", fontSize: "14px" }}><ReactMarkdown>{grants}</ReactMarkdown></div>}
                    </div>
                  </div>
                )}
              </>
            )}

            {startupSubTab === "browse" && (
              <>
                <div style={{ marginBottom: "24px" }}>
                  <h2 style={{ fontSize: "26px", fontWeight: 700, color: "#0f172a", margin: "0 0 6px" }}>Investor Ideas</h2>
                  <p style={{ color: "#64748b", margin: 0 }}>Investors have posted what they want to fund. {!can("pitch-this") && <span style={{ color: "#a16207", fontWeight: 600 }}>Upgrade to Entrepreneur to pitch directly to them.</span>}</p>
                </div>
                {investorIdeas.length === 0 ? (
                  <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "40px", textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                    <div style={{ fontSize: "40px", marginBottom: "12px" }}>💡</div>
                    <h3 style={{ color: "#0f172a", marginBottom: "8px" }}>No investor ideas posted yet</h3>
                    <p style={{ color: "#64748b" }}>Check back soon.</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {investorIdeas.map((idea) => (
                      <div key={idea.id} style={{ backgroundColor: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", border: "1px solid #f1f5f9" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                              <div style={{ width: "36px", height: "36px", backgroundColor: "#6366f1", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "13px", flexShrink: 0 }}>{idea.investorName.charAt(0).toUpperCase()}</div>
                              <div>
                                <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "16px" }}>{idea.investorName}</div>
                                {idea.firm && <div style={{ fontSize: "12px", color: "#64748b" }}>{idea.firm}</div>}
                              </div>
                            </div>
                            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
                              <span style={{ fontSize: "12px", backgroundColor: "#eff6ff", color: "#3b82f6", padding: "3px 10px", borderRadius: "99px", fontWeight: 600 }}>{idea.sector}</span>
                              <span style={{ fontSize: "12px", backgroundColor: "#f0fdf4", color: "#16a34a", padding: "3px 10px", borderRadius: "99px", fontWeight: 600 }}>💰 {idea.capitalCommitted}</span>
                              <span style={{ fontSize: "12px", backgroundColor: "#fefce8", color: "#ca8a04", padding: "3px 10px", borderRadius: "99px", fontWeight: 600 }}>⏰ {idea.meetingRate}/hr</span>
                            </div>
                            <p style={{ margin: 0, fontSize: "14px", color: "#334155", lineHeight: "1.6" }}>{idea.ideaDescription}</p>
                          </div>
                          <div style={{ marginLeft: "20px", flexShrink: 0 }}>
                            {can("pitch-this") ? (
                              <button onClick={() => pitchToIdea(idea)} style={{ padding: "9px 18px", fontSize: "13px", fontWeight: 700, backgroundColor: "#6366f1", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>Pitch This →</button>
                            ) : (
                              <LockedButton label="Pitch This" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {activeTab === "investor" && (
          <>
            <div style={{ display: "flex", gap: "4px", marginBottom: "28px", backgroundColor: "white", padding: "4px", borderRadius: "10px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", width: "fit-content" }}>
              <button onClick={() => { setInvestorSubTab("browse"); fetchPitches(); }} style={{ padding: "8px 22px", borderRadius: "7px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "14px", backgroundColor: investorSubTab === "browse" ? "#6366f1" : "transparent", color: investorSubTab === "browse" ? "white" : "#64748b" }}>Browse Startups</button>
              <button onClick={() => can("post-idea") ? setInvestorSubTab("post") : undefined} style={{ padding: "8px 22px", borderRadius: "7px", border: "none", fontWeight: 600, fontSize: "14px", backgroundColor: investorSubTab === "post" ? "#6366f1" : "transparent", color: can("post-idea") ? (investorSubTab === "post" ? "white" : "#64748b") : "#94a3b8", cursor: can("post-idea") ? "pointer" : "default", display: "flex", alignItems: "center", gap: "5px" }}>
                {!can("post-idea") && <span style={{ fontSize: "11px" }}>🔒</span>}
                Post an Idea
                {!can("post-idea") && <span style={{ fontSize: "10px", color: "#7c3aed", fontWeight: 700 }}>(Investor)</span>}
              </button>
            </div>

            {investorSubTab === "browse" && !can("post-idea") && (
              <div style={{ marginBottom: "20px" }}>
                <UpgradePrompt message="Post your own investment ideas and have entrepreneurs pitch directly to you." requiredPlan="Investor" />
              </div>
            )}

            {investorSubTab === "browse" && (
              <>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
                  <div>
                    <h2 style={{ fontSize: "26px", fontWeight: 700, color: "#0f172a", margin: "0 0 4px" }}>Startup Pitches</h2>
                    <p style={{ color: "#64748b", margin: 0 }}>Verified entrepreneurs actively seeking funding.{!can("unlimited-feedback-views") && usage.feedbacksViewed >= 1 && <span style={{ color: "#a16207", fontWeight: 600 }}> Upgrade to view full AI feedback on all pitches.</span>}</p>
                  </div>
                  <button onClick={fetchPitches} style={{ padding: "8px 16px", fontSize: "13px", fontWeight: 600, backgroundColor: "#f1f5f9", color: "#334155", border: "none", borderRadius: "8px", cursor: "pointer" }}>Refresh</button>
                </div>

                {pitches.length === 0 ? (
                  <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "40px", textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                    <div style={{ fontSize: "40px", marginBottom: "12px" }}>🚀</div>
                    <h3 style={{ color: "#0f172a", marginBottom: "8px" }}>No pitches yet</h3>
                    <p style={{ color: "#64748b" }}>Switch to the Startup tab to submit the first pitch.</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {pitches.map((p) => {
                      const feedbackLocked = !can("unlimited-feedback-views") && expandedId !== p.id && usage.feedbacksViewed >= 1;
                      return (
                        <div key={p.id} style={{ backgroundColor: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", border: "1px solid #f1f5f9" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div style={{ flex: 1 }}>
                              <h3 style={{ margin: "0 0 3px", color: "#0f172a", fontSize: "17px" }}>{p.company}</h3>
                              {p.tagline && <p style={{ margin: "0 0 10px", color: "#6366f1", fontSize: "13px", fontStyle: "italic" }}>{p.tagline}</p>}
                              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
                                {p.ask && <span style={{ fontSize: "12px", backgroundColor: "#f0fdf4", color: "#16a34a", padding: "3px 10px", borderRadius: "99px", fontWeight: 600 }}>Ask: {p.ask}</span>}
                                {p.deckName && <span style={{ fontSize: "12px", backgroundColor: "#eff6ff", color: "#3b82f6", padding: "3px 10px", borderRadius: "99px", fontWeight: 600 }}>📄 Deck attached</span>}
                                <span style={{ fontSize: "12px", backgroundColor: "#f8fafc", color: "#94a3b8", padding: "3px 10px", borderRadius: "99px" }}>{new Date(p.submittedAt).toLocaleDateString()}</span>
                              </div>
                              <div style={{ fontSize: "14px", color: "#334155" }}><strong>Problem:</strong> {p.problem.slice(0, 140)}{p.problem.length > 140 ? "…" : ""}</div>
                            </div>
                            <div style={{ display: "flex", gap: "8px", marginLeft: "16px", flexShrink: 0, flexDirection: "column", alignItems: "flex-end" }}>
                              {p.deckData ? (can("download-deck") ? <a href={p.deckData} download={p.deckName} style={{ padding: "7px 14px", fontSize: "12px", fontWeight: 600, backgroundColor: "#eff6ff", color: "#3b82f6", borderRadius: "8px", textDecoration: "none" }}>Download Deck</a> : <LockedButton label="Download Deck" requiredPlan="Investor" style={{ fontSize: "12px", padding: "7px 12px" }} />) : null}
                              {feedbackLocked ? <LockedButton label="View Feedback" style={{ fontSize: "12px", padding: "7px 12px" }} /> : <button onClick={() => handleViewFeedback(p.id)} style={{ padding: "7px 14px", fontSize: "12px", fontWeight: 600, backgroundColor: "#6366f1", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>{expandedId === p.id ? "Hide" : "View Feedback"}</button>}
                            </div>
                          </div>
                          {feedbackLocked && <div style={{ marginTop: "12px" }}><UpgradePrompt message="You've viewed 1 free AI feedback. Upgrade to see all startup pitches in full." /></div>}
                          {expandedId === p.id && (
                            <div style={{ marginTop: "20px", borderTop: "1px solid #f1f5f9", paddingTop: "20px" }}>
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "14px", fontSize: "13px" }}>
                                {p.solution && <div><strong style={{ color: "#334155" }}>Solution:</strong> <span style={{ color: "#64748b" }}>{p.solution}</span></div>}
                                {p.market && <div><strong style={{ color: "#334155" }}>Market:</strong> <span style={{ color: "#64748b" }}>{p.market}</span></div>}
                                {p.traction && <div><strong style={{ color: "#334155" }}>Traction:</strong> <span style={{ color: "#64748b" }}>{p.traction}</span></div>}
                              </div>
                              <div style={{ backgroundColor: "#f8fafc", borderRadius: "8px", padding: "16px", lineHeight: "1.7", color: "#334155", fontSize: "14px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                                  <div style={{ width: "22px", height: "22px", backgroundColor: "#6366f1", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "9px" }}>AI</div>
                                  <strong style={{ color: "#0f172a", fontSize: "13px" }}>AI Investor Feedback</strong>
                                </div>
                                <ReactMarkdown>{p.aiFeedback}</ReactMarkdown>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {investorSubTab === "post" && (
              can("post-idea") ? (
                <>
                  <div style={{ marginBottom: "24px" }}>
                    <h2 style={{ fontSize: "26px", fontWeight: 700, color: "#0f172a", margin: "0 0 6px" }}>Post an Investment Idea</h2>
                    <p style={{ color: "#64748b", margin: 0 }}>Tell entrepreneurs exactly what you want built and how much capital you&apos;ll commit.</p>
                  </div>
                  {ideaSubmitted ? (
                    <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "40px", textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                      <div style={{ fontSize: "40px", marginBottom: "12px" }}>🎯</div>
                      <h3 style={{ color: "#0f172a", marginBottom: "8px" }}>Idea posted successfully!</h3>
                      <p style={{ color: "#64748b", marginBottom: "20px" }}>Entrepreneurs can now see your idea and pitch to you directly.</p>
                      <button onClick={() => setIdeaSubmitted(false)} style={{ padding: "10px 24px", backgroundColor: "#6366f1", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}>Post Another Idea</button>
                    </div>
                  ) : (
                    <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "32px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                      {[{ key: "investorName", label: "Your Name", placeholder: "e.g. Sarah Chen" }, { key: "firm", label: "Firm / Organization (optional)", placeholder: "e.g. Sequoia Capital" }].map(({ key, label, placeholder }) => (
                        <div key={key} style={{ marginBottom: "18px" }}>
                          <label style={{ display: "block", fontWeight: 600, marginBottom: "5px", color: "#334155", fontSize: "14px" }}>{label}</label>
                          <input value={ideaForm[key as keyof typeof ideaForm]} onChange={(e) => setIdeaForm({ ...ideaForm, [key]: e.target.value })} placeholder={placeholder} style={{ width: "100%", padding: "10px 12px", fontSize: "14px", borderRadius: "8px", border: "1px solid #e2e8f0", boxSizing: "border-box", color: "#0f172a" }} />
                        </div>
                      ))}
                      <div style={{ marginBottom: "18px" }}>
                        <label style={{ display: "block", fontWeight: 600, marginBottom: "5px", color: "#334155", fontSize: "14px" }}>Industry / Sector</label>
                        <select value={ideaForm.sector} onChange={(e) => setIdeaForm({ ...ideaForm, sector: e.target.value })} style={{ width: "100%", padding: "10px 12px", fontSize: "14px", borderRadius: "8px", border: "1px solid #e2e8f0", boxSizing: "border-box", color: ideaForm.sector ? "#0f172a" : "#94a3b8", backgroundColor: "white" }}>
                          <option value="" disabled>Select a sector</option>
                          {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div style={{ marginBottom: "18px" }}>
                        <label style={{ display: "block", fontWeight: 600, marginBottom: "5px", color: "#334155", fontSize: "14px" }}>Idea Description</label>
                        <textarea value={ideaForm.ideaDescription} onChange={(e) => setIdeaForm({ ...ideaForm, ideaDescription: e.target.value })} placeholder="Describe the business or product you want an entrepreneur to build..." rows={4} style={{ width: "100%", padding: "10px 12px", fontSize: "14px", borderRadius: "8px", border: "1px solid #e2e8f0", resize: "vertical", boxSizing: "border-box", color: "#0f172a" }} />
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                        {[{ key: "capitalCommitted", label: "Capital Committed", placeholder: "e.g. $250K" }, { key: "equitySeeking", label: "Equity Seeking", placeholder: "e.g. 10–15%" }, { key: "meetingRate", label: "Meeting Rate ($/hr)", placeholder: "e.g. $500" }].map(({ key, label, placeholder }) => (
                          <div key={key}>
                            <label style={{ display: "block", fontWeight: 600, marginBottom: "5px", color: "#334155", fontSize: "14px" }}>{label}</label>
                            <input value={ideaForm[key as keyof typeof ideaForm]} onChange={(e) => setIdeaForm({ ...ideaForm, [key]: e.target.value })} placeholder={placeholder} style={{ width: "100%", padding: "10px 12px", fontSize: "14px", borderRadius: "8px", border: "1px solid #e2e8f0", boxSizing: "border-box", color: "#0f172a" }} />
                          </div>
                        ))}
                      </div>
                      <div style={{ backgroundColor: "#eff6ff", borderRadius: "8px", padding: "12px 16px", marginBottom: "20px", fontSize: "13px", color: "#1d4ed8" }}>
                        <strong>Pay-to-Meet:</strong> Your meeting rate filters out unserious founders. Rates typically range $100–$1,000/hr.
                      </div>
                      {ideaError && <div style={{ marginBottom: "16px", padding: "12px 16px", backgroundColor: "#fee2e2", borderRadius: "8px", color: "#dc2626" }}><strong>Error:</strong> {ideaError}</div>}
                      <button onClick={handlePostIdea} disabled={ideaLoading || !isIdeaValid} style={{ width: "100%", padding: "12px", fontSize: "15px", fontWeight: 700, backgroundColor: ideaLoading || !isIdeaValid ? "#94a3b8" : "#6366f1", color: "white", border: "none", borderRadius: "8px", cursor: ideaLoading || !isIdeaValid ? "not-allowed" : "pointer" }}>
                        {ideaLoading ? "Posting..." : "Post Investment Idea"}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "48px", textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                  <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔒</div>
                  <h3 style={{ color: "#0f172a", marginBottom: "8px" }}>Investor Plan Required</h3>
                  <p style={{ color: "#64748b", marginBottom: "24px", maxWidth: "400px", margin: "0 auto 24px" }}>Post investment ideas with committed capital and have vetted entrepreneurs pitch directly to you. Available on the Investor plan ($99/mo).</p>
                  <Link href="/pricing" style={{ padding: "12px 28px", backgroundColor: "#6366f1", color: "white", borderRadius: "8px", textDecoration: "none", fontWeight: 700, fontSize: "15px" }}>Upgrade to Investor →</Link>
                </div>
              )
            )}
          </>
        )}
      </main>
    </div>
  );
}
