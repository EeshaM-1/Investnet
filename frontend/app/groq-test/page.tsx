"use client";

import { useState } from "react";

export default function PitchPlatform() {
  const [activeTab, setActiveTab] = useState<"startup" | "investor">("startup");
  const [pitch, setPitch] = useState({
    company: "",
    tagline: "",
    problem: "",
    solution: "",
    market: "",
    traction: "",
    ask: "",
  });
  const [aiFeedback, setAiFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleAIFeedback = async () => {
    const prompt = `
Startup: ${pitch.company}
Tagline: ${pitch.tagline}
Problem: ${pitch.problem}
Solution: ${pitch.solution}
Market: ${pitch.market}
Traction: ${pitch.traction}
Funding Ask: ${pitch.ask}
    `.trim();

    setLoading(true);
    setError("");
    setAiFeedback("");

    try {
      const res = await fetch("/api/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setAiFeedback(data.message);
        setSubmitted(true);
      }
    } catch {
      setError("Failed to connect to AI");
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = pitch.company && pitch.problem && pitch.solution;

  return (
    <div style={{ fontFamily: "sans-serif", minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      {/* Header */}
      <header style={{ backgroundColor: "#0f172a", color: "white", padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 700 }}>PitchBridge</h1>
          <p style={{ margin: 0, fontSize: "13px", color: "#94a3b8" }}>Where startups meet investors</p>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={() => setActiveTab("startup")}
            style={{
              padding: "8px 20px", borderRadius: "6px", border: "none", cursor: "pointer",
              backgroundColor: activeTab === "startup" ? "#6366f1" : "transparent",
              color: activeTab === "startup" ? "white" : "#94a3b8",
              fontWeight: 600,
            }}
          >
            I'm a Startup
          </button>
          <button
            onClick={() => setActiveTab("investor")}
            style={{
              padding: "8px 20px", borderRadius: "6px", border: "none", cursor: "pointer",
              backgroundColor: activeTab === "investor" ? "#6366f1" : "transparent",
              color: activeTab === "investor" ? "white" : "#94a3b8",
              fontWeight: 600,
            }}
          >
            I'm an Investor
          </button>
        </div>
      </header>

      <main style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px" }}>
        {activeTab === "startup" ? (
          <>
            <div style={{ marginBottom: "32px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 700, color: "#0f172a" }}>Submit Your Pitch</h2>
              <p style={{ color: "#64748b" }}>Fill in your pitch deck details and get instant AI feedback before presenting to investors.</p>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "32px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
              {[
                { key: "company", label: "Company Name", placeholder: "e.g. Acme Inc." },
                { key: "tagline", label: "One-line Tagline", placeholder: "e.g. Airbnb for dog walks" },
                { key: "problem", label: "Problem You're Solving", placeholder: "What pain point exists?" },
                { key: "solution", label: "Your Solution", placeholder: "How do you solve it?" },
                { key: "market", label: "Market Size & Opportunity", placeholder: "TAM, SAM, SOM or target customer" },
                { key: "traction", label: "Traction / Progress", placeholder: "Revenue, users, pilots, partnerships..." },
                { key: "ask", label: "Funding Ask", placeholder: "e.g. $500K seed round for 18 months runway" },
              ].map(({ key, label, placeholder }) => (
                <div key={key} style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", fontWeight: 600, marginBottom: "6px", color: "#334155" }}>{label}</label>
                  <textarea
                    value={pitch[key as keyof typeof pitch]}
                    onChange={(e) => setPitch({ ...pitch, [key]: e.target.value })}
                    placeholder={placeholder}
                    rows={key === "company" || key === "tagline" || key === "ask" ? 1 : 3}
                    style={{
                      width: "100%", padding: "10px 12px", fontSize: "14px",
                      borderRadius: "8px", border: "1px solid #e2e8f0",
                      resize: "vertical", boxSizing: "border-box", color: "#0f172a",
                    }}
                  />
                </div>
              ))}

              <button
                onClick={handleAIFeedback}
                disabled={loading || !isFormValid}
                style={{
                  width: "100%", padding: "12px", fontSize: "16px", fontWeight: 600,
                  backgroundColor: loading || !isFormValid ? "#94a3b8" : "#6366f1",
                  color: "white", border: "none", borderRadius: "8px",
                  cursor: loading || !isFormValid ? "not-allowed" : "pointer",
                }}
              >
                {loading ? "Getting AI Feedback..." : "Get AI Feedback & Submit"}
              </button>
            </div>

            {error && (
              <div style={{ marginTop: "20px", padding: "12px 16px", backgroundColor: "#fee2e2", borderRadius: "8px", color: "#dc2626" }}>
                <strong>Error:</strong> {error}
              </div>
            )}

            {aiFeedback && (
              <div style={{ marginTop: "24px", backgroundColor: "white", borderRadius: "12px", padding: "32px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ width: "32px", height: "32px", backgroundColor: "#6366f1", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "14px" }}>AI</div>
                  <h3 style={{ margin: 0, color: "#0f172a" }}>AI Investor Feedback</h3>
                </div>
                <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.7", color: "#334155", margin: 0 }}>{aiFeedback}</p>
                {submitted && (
                  <div style={{ marginTop: "20px", padding: "12px 16px", backgroundColor: "#f0fdf4", borderRadius: "8px", color: "#16a34a", fontWeight: 600 }}>
                    Your pitch has been submitted and is now visible to investors.
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div>
            <div style={{ marginBottom: "32px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 700, color: "#0f172a" }}>Investor Dashboard</h2>
              <p style={{ color: "#64748b" }}>Browse startups actively seeking funding.</p>
            </div>
            <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "40px", textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🚀</div>
              <h3 style={{ color: "#0f172a", marginBottom: "8px" }}>Pitch submissions coming soon</h3>
              <p style={{ color: "#64748b" }}>Once startups submit their pitches, they'll appear here for investors to review and connect.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}