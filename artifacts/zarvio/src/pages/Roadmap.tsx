import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Zap, Circle } from "lucide-react";

const columns = [
  {
    title: "Shipped", color: "#34D399", bg: "rgba(5,150,105,0.1)", border: "rgba(5,150,105,0.2)",
    items: [
      "Lead scoring engine", "AI Deal Room", "Outreach generator",
      "CSV import", "Analytics dashboard", "Email sending (Resend)",
      "Battle Plan homepage", "Lead Explorer",
    ],
    icon: <CheckCircle2 style={{ width: 14, height: 14 }} />,
  },
  {
    title: "Building Now", color: "#60A5FA", bg: "rgba(37,99,235,0.1)", border: "rgba(37,99,235,0.2)",
    items: [
      "Lead Radar (Q2 2025)", "Ghost Closer beta (Q2 2025)",
      "Google Sign In (this week)", "Advanced filters in Lead Explorer",
    ],
    icon: <Zap style={{ width: 14, height: 14 }} />,
    pulse: true,
  },
  {
    title: "Next Up", color: "#A78BFA", bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.2)",
    items: [
      "Lead Marketplace", "AI Board Member reports",
      "HubSpot + Salesforce sync", "Mobile app (iOS)", "Team collaboration",
    ],
    icon: <Circle style={{ width: 14, height: 14 }} />,
  },
  {
    title: "Future", color: "#6B7280", bg: "rgba(107,114,128,0.05)", border: "rgba(107,114,128,0.15)",
    items: [
      "Voice AI for cold calling", "Video outreach AI",
      "Predictive revenue forecasting", "White label platform",
      "ZarvioAI API (public)",
    ],
    icon: <Circle style={{ width: 14, height: 14 }} />,
  },
];

export default function Roadmap() {
  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0F", color: "white", fontFamily: "Inter, sans-serif" }}>
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 50, borderBottom: "1px solid rgba(255,255,255,0.05)", background: "rgba(10,10,15,0.85)", backdropFilter: "blur(20px)", padding: "0 24px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #2563EB, #7C3AED)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontWeight: 800, fontSize: 18, lineHeight: 1, color: "white" }}>Z</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 18, color: "white" }}>ZarvioAI</span>
        </Link>
        <Link href="/auth"><Button variant="gradient" size="pill">Get Started Free</Button></Link>
      </nav>

      <div style={{ paddingTop: 140, paddingBottom: 100, maxWidth: 1200, margin: "0 auto", padding: "140px 24px 100px" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>PUBLIC ROADMAP</div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 800, marginBottom: 16 }}>What we're building</h1>
          <p style={{ color: "#9CA3AF", fontSize: 18, maxWidth: 500, margin: "0 auto" }}>Total transparency on what's shipped, in progress, and coming next.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
          {columns.map((col, i) => (
            <div key={i} style={{ background: col.bg, border: `1px solid ${col.border}`, borderRadius: 20, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                <div style={{ color: col.color }}>{col.icon}</div>
                <h2 style={{ fontSize: 16, fontWeight: 700, color: col.color }}>
                  {col.title}
                  {col.pulse && <span style={{ display: "inline-block", width: 8, height: 8, background: col.color, borderRadius: "50%", marginLeft: 8, animation: "pulse 2s infinite" }} />}
                </h2>
              </div>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {col.items.map((item, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "#D1D5DB" }}>
                    <div style={{ color: col.color, marginTop: 2, flexShrink: 0 }}>{col.icon}</div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
