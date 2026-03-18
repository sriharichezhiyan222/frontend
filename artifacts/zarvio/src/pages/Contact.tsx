import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [sent, setSent] = useState(false);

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

      <div style={{ paddingTop: 140, paddingBottom: 100, maxWidth: 640, margin: "0 auto", padding: "140px 24px 100px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>GET IN TOUCH</div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, marginBottom: 16 }}>Contact us</h1>
          <p style={{ color: "#9CA3AF", fontSize: 16 }}>We'd love to hear from you. We reply within 4 hours.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 48 }}>
          {[{ label: "Sales", email: "sales@zarvio.ai" }, { label: "Support", email: "support@zarvio.ai" }, { label: "Press", email: "press@zarvio.ai" }].map((c, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: 20, textAlign: "center" }}>
              <div style={{ color: "#9CA3AF", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{c.label}</div>
              <div style={{ color: "#60A5FA", fontSize: 13 }}>{c.email}</div>
            </div>
          ))}
        </div>

        {sent ? (
          <div style={{ background: "rgba(5,150,105,0.1)", border: "1px solid rgba(5,150,105,0.3)", borderRadius: 20, padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>✅</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Message sent!</h3>
            <p style={{ color: "#9CA3AF" }}>We'll get back to you within 4 hours.</p>
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: 40 }}>
            {["Name", "Email"].map(field => (
              <div key={field} style={{ marginBottom: 20 }}>
                <label style={{ display: "block", color: "#9CA3AF", fontSize: 12, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 8 }}>{field}</label>
                <input required type={field === "Email" ? "email" : "text"} placeholder={field === "Email" ? "you@company.com" : "Your name"}
                  style={{ width: "100%", background: "#0A0A0F", border: "1px solid #2A2A3E", borderRadius: 12, padding: "12px 16px", color: "white", fontSize: 15, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", color: "#9CA3AF", fontSize: 12, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 8 }}>Message</label>
              <textarea required rows={5} placeholder="How can we help?" style={{ width: "100%", background: "#0A0A0F", border: "1px solid #2A2A3E", borderRadius: 12, padding: "12px 16px", color: "white", fontSize: 15, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
            </div>
            <Button variant="gradient" type="submit" className="w-full" style={{ borderRadius: 999, height: 52, fontSize: 16 }}>Send Message</Button>
          </form>
        )}
      </div>
    </div>
  );
}
