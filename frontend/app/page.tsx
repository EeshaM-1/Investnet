"use client";

import Link from "next/link";
import { useState } from "react";

const STATS = [
  { value: "82%", label: "of startups fail due to lack of funding", color: "#f87171" },
  { value: "53%", label: "of investors can't find value-aligned deals", color: "#fb923c" },
  { value: "<1%", label: "cold outreach conversion — we target 10%", color: "#facc15" },
];

const HOW_IT_WORKS_STARTUP = [
  { icon: "✍️", title: "Submit Your Pitch", desc: "Fill in your problem, solution, market size, and ask. Takes 5 minutes." },
  { icon: "🤖", title: "Get AI Feedback", desc: "Receive instant investor-readiness scoring and improvement suggestions." },
  { icon: "👀", title: "Investors Find You", desc: "Verified investors browse live pitches and reach out directly." },
  { icon: "💰", title: "Close the Round", desc: "Negotiate, meet, and secure funding — all on Investnet." },
];

const HOW_IT_WORKS_INVESTOR = [
  { icon: "📋", title: "Post Your Idea", desc: "Describe the business you want built and commit capital upfront." },
  { icon: "📬", title: "Receive Pitches", desc: "Vetted entrepreneurs pitch directly to your specific idea." },
  { icon: "⏰", title: "Set Your Rate", desc: "Charge a meeting rate ($100–$1,000/hr) to filter serious founders only." },
  { icon: "🤝", title: "Deploy Capital", desc: "Review, meet, and invest in the startups that match your vision." },
];

const DIFFERENTIATORS = [
  { icon: "🎯", title: "Intent-First Matching", desc: "Investors post ideas with committed capital. Startups pitch to real intent, not blind inboxes." },
  { icon: "🤖", title: "AI Pitch Coaching", desc: "Every submission gets instant AI feedback to strengthen the pitch before investors see it." },
  { icon: "💸", title: "Pay-to-Meet Filter", desc: "Investors set a meeting rate that filters unserious founders — your time stays protected." },
  { icon: "📄", title: "Grant Finder", desc: "AI surfaces non-dilutive grants and programs tailored to your startup's sector and stage." },
  { icon: "🔬", title: "Vetted Both Ways", desc: "Startups are scored before listing. Investors are verified before gaining access to pitches." },
];

const PRICING_PREVIEW = [
  { name: "Free", price: "$0", desc: "1 pitch · browse investor ideas · limited feedback", cta: "Get Started", href: "/dashboard", highlight: false },
  { name: "Entrepreneur", price: "$49/mo", desc: "Unlimited pitches · deck upload · grant finder · AI feedback", cta: "Start as Entrepreneur", href: "/pricing", highlight: false },
  { name: "Investor", price: "$99/mo", desc: "Post ideas · browse pitches · deck access · deal flow tools", cta: "Start as Investor", href: "/pricing", highlight: true },
  { name: "Enterprise", price: "$499/mo", desc: "Multi-seat · custom vetting · analytics · dedicated manager", cta: "Contact Sales", href: "/pricing", highlight: false },
];

export default function HomePage() {
  const [activeWho, setActiveWho] = useState<"startup" | "investor">("startup");

  return (
    <div style={{ fontFamily: "sans-serif", backgroundColor: "#0f172a", color: "white", minHeight: "100vh" }}>
      {/* Nav */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 60px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div>
          <div style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.5px" }}>Investnet</div>
          <div style={{ fontSize: "11px", color: "#6366f1", fontWeight: 600, marginTop: "1px" }}>A Marketplace For Minds And Money</div>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <Link href="/pricing" style={{ padding: "8px 18px", color: "#94a3b8", textDecoration: "none", fontWeight: 600, fontSize: "14px" }}>Pricing</Link>
          <Link href="/dashboard" style={{ padding: "9px 22px", backgroundColor: "#6366f1", color: "white", borderRadius: "8px", textDecoration: "none", fontWeight: 700, fontSize: "14px" }}>
            Open App →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: "center", padding: "100px 40px 80px", maxWidth: "820px", margin: "0 auto" }}>
        <div style={{ display: "inline-block", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", backgroundColor: "rgba(99,102,241,0.15)", color: "#818cf8", padding: "6px 14px", borderRadius: "99px", marginBottom: "28px", border: "1px solid rgba(99,102,241,0.3)" }}>
          Now live — Investnet Beta
        </div>
        <h1 style={{ fontSize: "clamp(38px, 6vw, 68px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 24px", letterSpacing: "-1.5px" }}>
          A Marketplace For<br />
          <span style={{ background: "linear-gradient(90deg, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Minds And Money
          </span>
        </h1>
        <p style={{ fontSize: "20px", color: "#94a3b8", lineHeight: 1.6, margin: "0 0 40px", maxWidth: "580px", marginLeft: "auto", marginRight: "auto" }}>
          Where investors post ideas with committed capital, and startups pitch directly to real intent — not cold inboxes.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/dashboard" style={{ padding: "14px 32px", backgroundColor: "#6366f1", color: "white", borderRadius: "10px", textDecoration: "none", fontWeight: 700, fontSize: "16px", letterSpacing: "-0.3px" }}>
            Submit Your Pitch →
          </Link>
          <Link href="/dashboard" style={{ padding: "14px 32px", backgroundColor: "rgba(255,255,255,0.07)", color: "white", borderRadius: "10px", textDecoration: "none", fontWeight: 700, fontSize: "16px", border: "1px solid rgba(255,255,255,0.12)" }}>
            Browse as Investor
          </Link>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ display: "flex", justifyContent: "center", gap: "0", borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)", flexWrap: "wrap" }}>
        {STATS.map((s, i) => (
          <div key={i} style={{ padding: "32px 48px", textAlign: "center", borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none", flex: "1 1 200px" }}>
            <div style={{ fontSize: "40px", fontWeight: 800, color: s.color, letterSpacing: "-1px" }}>{s.value}</div>
            <div style={{ fontSize: "13px", color: "#64748b", marginTop: "6px", maxWidth: "200px", lineHeight: 1.5 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section style={{ maxWidth: "960px", margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 800, margin: "0 0 16px", letterSpacing: "-0.5px" }}>How It Works</h2>
          <div style={{ display: "flex", gap: "4px", justifyContent: "center", backgroundColor: "rgba(255,255,255,0.05)", padding: "4px", borderRadius: "10px", width: "fit-content", margin: "0 auto" }}>
            <button onClick={() => setActiveWho("startup")} style={{ padding: "8px 24px", borderRadius: "7px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "14px", backgroundColor: activeWho === "startup" ? "#6366f1" : "transparent", color: activeWho === "startup" ? "white" : "#94a3b8" }}>For Startups</button>
            <button onClick={() => setActiveWho("investor")} style={{ padding: "8px 24px", borderRadius: "7px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "14px", backgroundColor: activeWho === "investor" ? "#6366f1" : "transparent", color: activeWho === "investor" ? "white" : "#94a3b8" }}>For Investors</button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }}>
          {(activeWho === "startup" ? HOW_IT_WORKS_STARTUP : HOW_IT_WORKS_INVESTOR).map((step, i) => (
            <div key={i} style={{ backgroundColor: "rgba(255,255,255,0.04)", borderRadius: "12px", padding: "28px 24px", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ fontSize: "28px", marginBottom: "14px" }}>{step.icon}</div>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#6366f1", letterSpacing: "0.08em", marginBottom: "8px" }}>STEP {i + 1}</div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 8px", color: "white" }}>{step.title}</h3>
              <p style={{ fontSize: "14px", color: "#64748b", margin: 0, lineHeight: 1.6 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Differentiators */}
      <section style={{ backgroundColor: "rgba(99,102,241,0.05)", borderTop: "1px solid rgba(99,102,241,0.15)", borderBottom: "1px solid rgba(99,102,241,0.15)", padding: "100px 40px" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{ fontSize: "36px", fontWeight: 800, margin: "0 0 12px", letterSpacing: "-0.5px" }}>Why Investnet?</h2>
            <p style={{ color: "#64748b", fontSize: "16px", margin: 0 }}>We solve the problems that make fundraising broken.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {DIFFERENTIATORS.map((d, i) => (
              <div key={i} style={{ display: "flex", gap: "16px", backgroundColor: "rgba(255,255,255,0.03)", borderRadius: "12px", padding: "24px", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize: "24px", flexShrink: 0 }}>{d.icon}</div>
                <div>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, margin: "0 0 6px", color: "white" }}>{d.title}</h3>
                  <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.6 }}>{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section style={{ maxWidth: "960px", margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 800, margin: "0 0 12px", letterSpacing: "-0.5px" }}>Simple Pricing</h2>
          <p style={{ color: "#64748b", fontSize: "16px", margin: 0 }}>Start free. Upgrade when you need more.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
          {PRICING_PREVIEW.map((p, i) => (
            <div key={i} style={{ backgroundColor: p.highlight ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.04)", borderRadius: "12px", padding: "28px 22px", border: p.highlight ? "2px solid #6366f1" : "1px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column" }}>
              {p.highlight && <div style={{ fontSize: "10px", fontWeight: 700, color: "#818cf8", letterSpacing: "0.1em", marginBottom: "10px" }}>MOST POPULAR</div>}
              <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "4px" }}>{p.name}</div>
              <div style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px", color: p.highlight ? "#818cf8" : "white", marginBottom: "10px" }}>{p.price}</div>
              <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.6, flexGrow: 1, margin: "0 0 20px" }}>{p.desc}</p>
              <Link href={p.href} style={{ display: "block", textAlign: "center", padding: "9px 16px", backgroundColor: p.highlight ? "#6366f1" : "transparent", color: p.highlight ? "white" : "#818cf8", borderRadius: "8px", textDecoration: "none", fontWeight: 600, fontSize: "13px", border: p.highlight ? "none" : "1px solid rgba(99,102,241,0.4)" }}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "#475569", fontSize: "13px", marginTop: "28px" }}>
          All paid plans include a 14-day free trial. No credit card required for Free.
        </p>
      </section>

      {/* CTA banner */}
      <section style={{ backgroundColor: "#6366f1", padding: "80px 40px", textAlign: "center" }}>
        <h2 style={{ fontSize: "36px", fontWeight: 800, margin: "0 0 16px", letterSpacing: "-0.5px" }}>Ready to connect?</h2>
        <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.8)", margin: "0 0 36px" }}>Submit your first pitch free. No credit card required.</p>
        <Link href="/dashboard" style={{ display: "inline-block", padding: "14px 36px", backgroundColor: "white", color: "#6366f1", borderRadius: "10px", textDecoration: "none", fontWeight: 800, fontSize: "16px" }}>
          Start for Free →
        </Link>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.07)", padding: "32px 60px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: "16px" }}>Investnet</div>
          <div style={{ fontSize: "12px", color: "#475569", marginTop: "2px" }}>© 2026 Investnet. All rights reserved.</div>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          <Link href="/dashboard" style={{ color: "#475569", textDecoration: "none", fontSize: "13px" }}>App</Link>
          <Link href="/pricing" style={{ color: "#475569", textDecoration: "none", fontSize: "13px" }}>Pricing</Link>
        </div>
      </footer>
    </div>
  );
}
