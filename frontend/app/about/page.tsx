export default function AboutPage() {
  return (
    <div style={{ fontFamily: "sans-serif", minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <main style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px" }}>About Investnet</h1>
        <p style={{ fontSize: "18px", color: "#6366f1", fontWeight: 600, marginBottom: "24px" }}>A Marketplace For Minds And Money</p>
        <p style={{ color: "#334155", lineHeight: "1.8", marginBottom: "16px" }}>
          Investnet is an online platform that connects vetted investors and entrepreneurs. It addresses two sides of the same problem: investors with capital and ideas seeking execution partners, and entrepreneurs with a vision seeking funding.
        </p>
        <p style={{ color: "#334155", lineHeight: "1.8", marginBottom: "16px" }}>
          82% of startups fail due to lack of funding. Cold outreach on LinkedIn converts at less than 1%. Investnet is built to fix that — with verified user pools, investor-led idea posting, and a structured pay-to-meet system that filters for serious, committed parties on both sides.
        </p>
        <p style={{ color: "#334155", lineHeight: "1.8" }}>
          Founded by Eesha Mehta, CEO, with real-world experience in startup marketing, small business operations, and firsthand insight into both fundraising frustrations and investor inefficiencies.
        </p>
      </main>
    </div>
  );
}
