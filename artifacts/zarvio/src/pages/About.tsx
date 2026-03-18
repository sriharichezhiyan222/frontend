import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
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

      <div style={{ paddingTop: 140, paddingBottom: 100, maxWidth: 900, margin: "0 auto", padding: "140px 24px 100px" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>ABOUT ZARVIOAI</div>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 800, marginBottom: 20 }}>
            Every founder deserves<br />
            <span style={{ backgroundImage: "linear-gradient(90deg, #60A5FA, #A78BFA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>a world-class sales team.</span>
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: 20, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>Most can't afford one. We built the AI version.</p>
        </div>

        {/* Why we built this */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: 48, marginBottom: 32 }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 20 }}>Why we built this</h2>
          <p style={{ color: "#9CA3AF", fontSize: 16, lineHeight: 1.8 }}>
            We watched hundreds of talented founders build incredible products — then struggle to sell them. Not because they lacked skill, but because they couldn't afford the kind of sales infrastructure that enterprise companies take for granted.
          </p>
          <p style={{ color: "#9CA3AF", fontSize: 16, lineHeight: 1.8, marginTop: 16 }}>
            A full sales team costs $30K+ per month. A good CRM is $500/month. Sales training is thousands more. Most founders are left with spreadsheets and guesswork. ZarvioAI changes that permanently.
          </p>
        </div>

        {/* Mission */}
        <div style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.1), rgba(124,58,237,0.1))", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 24, padding: 48, marginBottom: 32 }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 20 }}>Our mission</h2>
          <p style={{ color: "#D1D5DB", fontSize: 18, lineHeight: 1.8, fontStyle: "italic" }}>
            "Make enterprise-grade sales intelligence available to every business on earth. Free to start. Powerful at scale."
          </p>
        </div>

        {/* Values */}
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32, textAlign: "center" }}>Our values</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginBottom: 64 }}>
          {[
            { icon: "🎯", title: "Results over features", desc: "We ship things that close deals, not things that look impressive in demos." },
            { icon: "🤖", title: "Honest AI", desc: "No hallucinations in deal data. If the AI doesn't know, it says so." },
            { icon: "🚀", title: "Founder first", desc: "Every feature is designed for the solo founder, not the enterprise buyer." },
            { icon: "🆓", title: "Free by default", desc: "Real value is available free. Premium is for those who want to scale faster." },
          ].map((v, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 28, textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{v.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{v.title}</h3>
              <p style={{ color: "#9CA3AF", fontSize: 13, lineHeight: 1.6 }}>{v.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link href="/auth">
            <Button variant="gradient" size="lg" style={{ borderRadius: 999, height: 56, fontSize: 18, padding: "0 40px" }}>
              Join ZarvioAI Free <ChevronRight style={{ width: 20, height: 20, marginLeft: 8 }} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
