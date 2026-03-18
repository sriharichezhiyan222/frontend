import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, CheckCircle2, ChevronRight, Github, Twitter, Linkedin, Radio, Sparkles, Shield, TrendingUp, X, Check, ChevronDown, RefreshCw, Rocket, ArrowRight } from "lucide-react";

/* ── Scroll fade-in hook using Intersection Observer ── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { el.style.opacity = "1"; el.style.transform = "none"; return; }
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.style.opacity = "1"; el.style.transform = "translateY(0)"; obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── Staggered children fade-in ── */
function useFadeInStagger(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const parent = ref.current;
    if (!parent) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const children = Array.from(parent.children) as HTMLElement[];
    if (prefersReduced) { children.forEach(c => { c.style.opacity = "1"; c.style.transform = "none"; }); return; }
    children.forEach((c, i) => {
      c.style.opacity = "0";
      c.style.transform = "translateY(30px)";
      c.style.transition = `opacity 0.4s ease ${i * 0.1}s, transform 0.4s ease ${i * 0.1}s`;
    });
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        children.forEach(c => { c.style.opacity = "1"; c.style.transform = "translateY(0)"; });
        obs.disconnect();
      }
    }, { threshold: 0.08 });
    obs.observe(parent);
    return () => obs.disconnect();
  }, [count]);
  return ref;
}

/* ── Wireframe Sphere ── */
function WireframeSphere() {
  return (
    <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%", opacity: 0.15 }} xmlns="http://www.w3.org/2000/svg">
      <defs><style>{`
        @keyframes rotateSphere { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .sr { animation: rotateSphere linear infinite; transform-origin: 200px 200px; }
        .sr1 { animation-duration: 8s; } .sr2 { animation-duration: 12s; animation-direction: reverse; }
        .sr3 { animation-duration: 16s; } .sr4 { animation-duration: 20s; animation-direction: reverse; }
      `}</style></defs>
      <circle cx="200" cy="200" r="150" fill="none" stroke="#2563EB" strokeWidth="0.5" strokeOpacity="0.6"/>
      <ellipse className="sr sr1" cx="200" cy="200" rx="150" ry="40" fill="none" stroke="#2563EB" strokeWidth="0.8" strokeOpacity="0.5"/>
      <ellipse className="sr sr2" cx="200" cy="200" rx="150" ry="70" fill="none" stroke="#3B82F6" strokeWidth="0.8" strokeOpacity="0.4"/>
      <ellipse className="sr sr3" cx="200" cy="200" rx="150" ry="110" fill="none" stroke="#60A5FA" strokeWidth="0.8" strokeOpacity="0.3"/>
      <ellipse className="sr sr4" cx="200" cy="200" rx="150" ry="145" fill="none" stroke="#93C5FD" strokeWidth="0.6" strokeOpacity="0.2"/>
      <ellipse cx="200" cy="200" rx="40" ry="150" fill="none" stroke="#2563EB" strokeWidth="0.8" strokeOpacity="0.5"/>
      <ellipse cx="200" cy="200" rx="80" ry="150" fill="none" stroke="#3B82F6" strokeWidth="0.6" strokeOpacity="0.35"/>
      <ellipse cx="200" cy="200" rx="120" ry="150" fill="none" stroke="#60A5FA" strokeWidth="0.6" strokeOpacity="0.25"/>
    </svg>
  );
}

/* ── Ticker ── */
function Ticker() {
  const items = [
    { text: "🔥 Anna Schmidt just closed ", hi: "$25K deal" }, { text: "⚡ Michael Chang replied in ", hi: "2 hours" },
    { text: "🎯 Sarah Jenkins scored ", hi: "HIGH 90" }, { text: "💰 5 deals closed via ZarvioAI today" },
    { text: "📈 Pipeline up ", hi: "40%" }, { text: "🤝 David Miller entered Deal Room" },
    { text: "🚀 TechCorp closed ", hi: "$18K" }, { text: "⭐ Marcus replied within ", hi: "1 hour" },
  ];
  const all = [...items, ...items, ...items];
  return (
    <div style={{ background: "#0F0F17", height: 48, overflow: "hidden", borderTop: "1px solid #1E1E2E", borderBottom: "1px solid #1E1E2E", display: "flex", alignItems: "center" }}>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.33%); } }
        .t-track { display: flex; animation: marquee 40s linear infinite; width: max-content; }
        .t-wrap:hover .t-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .t-track { animation: none; } }
      `}</style>
      <div className="t-wrap" style={{ overflow: "hidden", width: "100%" }}>
        <div className="t-track">
          {all.map((item, i) => (
            <span key={i} style={{ whiteSpace: "nowrap", fontSize: 13, color: "#9CA3AF", margin: "0 28px" }}>
              {item.text}{item.hi && <strong style={{ color: item.hi.includes("$") ? "#34D399" : "white" }}>{item.hi}</strong>}
              {i < all.length - 1 && <span style={{ color: "#2563EB", marginLeft: 28 }}>·</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── FAQ Item ── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #1E1E2E" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", background: "none", border: "none", cursor: "pointer", color: "white", textAlign: "left", fontSize: 15, fontWeight: 500 }}>
        {q}<ChevronDown style={{ width: 18, height: 18, color: "#9CA3AF", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }} />
      </button>
      {open && <p style={{ color: "#9CA3AF", fontSize: 14, lineHeight: 1.7, paddingBottom: 18, margin: 0 }}>{a}</p>}
    </div>
  );
}

/* ── Feature Card ── */
function FeatureCard({ icon, color, badge, badgeColor, title, subtitle, subtitleColor, desc, bullets, preview, stat }: any) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${hovered ? color + "66" : "rgba(255,255,255,0.06)"}`, borderRadius: 20, padding: 32, transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s", transform: hovered ? "translateY(-6px)" : "none", boxShadow: hovered ? `0 20px 60px ${color}18` : "none", display: "flex", flexDirection: "column", gap: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <div style={{ width: 48, height: 48, background: color + "18", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
        <span style={{ background: badgeColor + "25", color: badgeColor, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", padding: "3px 8px", borderRadius: 4 }}>{badge}</span>
      </div>
      <h3 style={{ fontSize: 20, fontWeight: 700, color: "white", marginBottom: 4 }}>{title}</h3>
      <p style={{ color: subtitleColor, fontSize: 13, marginBottom: 14, fontWeight: 500 }}>{subtitle}</p>
      <p style={{ color: "#9CA3AF", fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>{desc}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 16px", display: "flex", flexDirection: "column", gap: 7 }}>
        {bullets.map((b: string, i: number) => (
          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#D1D5DB" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: color, marginTop: 5, flexShrink: 0 }} />{b}
          </li>
        ))}
      </ul>
      {preview}
      <p style={{ color: "#34D399", fontSize: 12, margin: "12px 0 0" }}>{stat}</p>
    </div>
  );
}

/* ══════════════════════════════════════════
   MAIN LANDING PAGE
══════════════════════════════════════════ */
export default function Landing() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [activeNav, setActiveNav] = useState<string | null>(null);

  const heroRef = useFadeIn();
  const featuresHeadRef = useFadeIn();
  const featureCardsRef = useFadeInStagger(4);
  const socialRef = useFadeInStagger(3);
  const howWorksHeadRef = useFadeIn();
  const step1Ref = useFadeIn();
  const step2Ref = useFadeIn();
  const step3Ref = useFadeIn();
  const flywheelHeadRef = useFadeIn();
  const flywheelCardsRef = useFadeInStagger(4);
  const compHeadRef = useFadeIn();
  const compTableRef = useFadeIn();
  const pricingHeadRef = useFadeIn();
  const pricingCardsRef = useFadeInStagger(3);
  const faqRef = useFadeIn();

  const proPrice = billing === "monthly" ? 49 : 39;
  const agencyPrice = billing === "monthly" ? 149 : 119;

  /* Trusted-by marquee items */
  const trustedItems = ["SaaS Startups", "Consulting Agencies", "Fintech Companies", "IT Services", "Marketing Agencies", "E-commerce Brands", "Healthcare Tech", "AI Companies"];

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0F", color: "white", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        .text-grad { background: linear-gradient(90deg, #60A5FA, #A78BFA); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        @keyframes marquee2 { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .tr-track { display: flex; gap: 12px; animation: marquee2 30s linear infinite; width: max-content; }
        .tr-wrap:hover .tr-track { animation-play-state: paused; }
        .tr-pill { display: inline-flex; align-items: center; padding: 5px 14px; border: 1px solid #2A2A3E; border-radius: 999px; color: #9CA3AF; font-size: 12px; white-space: nowrap; }
        @media (prefers-reduced-motion: reduce) { .tr-track { animation: none; } }
        @keyframes navIn { from { opacity:0; transform: translateX(-50%) translateY(-8px); } to { opacity:1; transform: translateX(-50%) translateY(0); } }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 500, borderBottom: "1px solid rgba(255,255,255,0.05)", background: "rgba(10,10,15,0.9)", backdropFilter: "blur(16px)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "white" }}>
            <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #2563EB, #7C3AED)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontWeight: 800, fontSize: 18, lineHeight: 1 }}>Z</span>
            </div>
            <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" }}>ZarvioAI</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 14, fontWeight: 500 }} className="hidden md:flex">
            {[
              { label: "Features", href: "#features" },
              { label: "How it works", href: "/how-it-works" },
              { label: "Pricing", href: "/pricing" },
              { label: "About", href: "/about" },
              { label: "Roadmap", href: "/roadmap" },
            ].map(({ label, href }) => (
              <a key={label} href={href}
                style={{ color: "#9CA3AF", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "white")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9CA3AF")}>
                {label}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Link href="/auth" style={{ fontSize: 14, fontWeight: 500, color: "#D1D5DB", textDecoration: "none" }} className="hidden sm:block">Sign in</Link>
            <Link href="/auth"><Button variant="gradient" size="pill">Get Started Free</Button></Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, #80808012 1px, transparent 1px), linear-gradient(to bottom, #80808012 1px, transparent 1px)", backgroundSize: "24px 24px", maskImage: "radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%)" }} />
        <div style={{ position: "absolute", top: 0, right: 0, width: 500, height: 500, background: "rgba(124,58,237,0.18)", borderRadius: "50%", filter: "blur(100px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 500, height: 500, background: "rgba(37,99,235,0.18)", borderRadius: "50%", filter: "blur(100px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
          <div style={{ width: 500, height: 500 }}><WireframeSphere /></div>
        </div>

        <div ref={heroRef} style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 999, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", marginBottom: 32 }}>
            <Zap style={{ width: 16, height: 16, color: "#60A5FA" }} />
            <span style={{ fontSize: 14, fontWeight: 500, color: "#D1D5DB" }}>The AI Revenue Team for Every Business</span>
          </div>
          <h1 style={{ fontSize: "clamp(40px, 8vw, 88px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 24 }}>
            Your AI Revenue Team.<br />
            <span className="text-grad">Always Closing.</span>
          </h1>
          <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "#9CA3AF", maxWidth: 640, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Join thousands of founders replacing expensive sales teams with AI. Find leads, negotiate deals, and close revenue automatically.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 64 }}>
            <Link href="/auth"><Button variant="gradient" size="lg" style={{ fontSize: 18, padding: "0 40px", height: 56, borderRadius: 999 }}>Start for Free <ChevronRight style={{ width: 20, height: 20, marginLeft: 8 }} /></Button></Link>
            <Button variant="outline" size="lg" style={{ fontSize: 18, padding: "0 40px", height: 56, borderRadius: 999, borderColor: "rgba(255,255,255,0.2)", color: "white" }}>Watch Demo ▶</Button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, maxWidth: 700, margin: "0 auto 48px", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 40 }}>
            {[{ val: "10,000+", label: "Leads Analyzed" }, { val: "3x", label: "Higher Close Rate" }, { val: "$2M+", label: "Pipeline Generated" }].map((s, i) => (
              <div key={i}><div style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700, marginBottom: 4 }}>{s.val}</div><div style={{ fontSize: 14, color: "#9CA3AF" }}>{s.label}</div></div>
            ))}
          </div>
          {/* Trusted-by */}
          <div style={{ marginTop: 8 }}>
            <div style={{ color: "#6B7280", fontSize: 12, marginBottom: 14, letterSpacing: "0.05em" }}>TRUSTED BY FOUNDERS AT</div>
            <div className="tr-wrap" style={{ overflow: "hidden" }}>
              <div className="tr-track">
                {[...trustedItems, ...trustedItems].map((item, i) => <span key={i} className="tr-pill">{item}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <Ticker />

      {/* ── FEATURES ── */}
      <section id="features" style={{ background: "#0F0F17", padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div ref={featuresHeadRef} style={{ textAlign: "center", marginBottom: 64 }}>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 46px)", fontWeight: 700 }}>
              Everything your revenue team does. <span className="text-grad">Automated.</span>
            </h2>
          </div>
          <div ref={featureCardsRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 24 }}>
            <FeatureCard
              icon={<Radio style={{ width: 22, height: 22, color: "#60A5FA" }} />} color="#2563EB"
              badge="COMING SOON" badgeColor="#FB923C"
              title="Lead Radar" subtitle="Never miss a buying signal again" subtitleColor="#60A5FA"
              desc="Most sales teams waste 80% of their time contacting people who aren't ready to buy. Lead Radar changes this completely."
              bullets={["Monitors LinkedIn, news, and job boards 24/7", "Detects funding announcements instantly", "Alerts you when a company hires a new VP", "Flags when prospects post about pain points"]}
              preview={
                <div style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.15)", borderRadius: 12, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#60A5FA", marginBottom: 6 }}>📡 New signal detected</div>
                  <div style={{ fontSize: 13, color: "#E5E7EB", marginBottom: 4 }}>TechCorp just raised Series B — $12M</div>
                  <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 8 }}>CTO is actively hiring sales tools</div>
                  <span style={{ background: "#059669", color: "white", fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 4 }}>High intent</span>
                </div>
              }
              stat="Catch buyers 3x earlier than competitors"
            />
            <FeatureCard
              icon={<Sparkles style={{ width: 22, height: 22, color: "#A78BFA" }} />} color="#7C3AED"
              badge="LIVE NOW" badgeColor="#34D399"
              title="AI Deal Room" subtitle="Your complete deal-closing command center" subtitleColor="#34D399"
              desc="Stop going into deals blind. The AI Deal Room gives you a complete intelligence brief on every prospect before you say a single word."
              bullets={["Predicts exact deal size based on company data", "Generates first offer and walk-away price", "Lists every objection they will raise", "Tells you exactly how to overcome each one", "Writes your opening pitch line"]}
              preview={
                <div style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 12, padding: 14 }}>
                  <div style={{ fontSize: 13, color: "white", fontWeight: 600, marginBottom: 4 }}>Anna Schmidt · CEO · SkyLayer Consulting</div>
                  <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 4 }}>Deal size: $20K–$30K · Health: 92%</div>
                  <div style={{ fontSize: 12, color: "#D1D5DB" }}>How to win: Offer phased rollout →</div>
                </div>
              }
              stat="Users close 3x more deals using AI Deal Room"
            />
            <FeatureCard
              icon={<Shield style={{ width: 22, height: 22, color: "#34D399" }} />} color="#059669"
              badge="COMING SOON" badgeColor="#FB923C"
              title="Ghost Closer" subtitle="A senior closer whispering in your ear" subtitleColor="#60A5FA"
              desc="What if you had a world-class sales coach listening to every call and telling you exactly what to say in real time? That's Ghost Closer."
              bullets={["Listens to your live sales call in real time", "Instantly suggests the perfect response to objections", "Detects buying signals in their voice", "Alerts you when to go for the close", "Drafts follow-up email as you speak"]}
              preview={
                <div style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 12, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#A78BFA", marginBottom: 6 }}>👻 Ghost Closer — Live</div>
                  <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 6 }}>Prospect: "We're already using Apollo..."</div>
                  <div style={{ fontSize: 12, color: "#E5E7EB", fontStyle: "italic" }}>AI: "Apollo cut data accuracy by 40% — ours is 3x more accurate."</div>
                </div>
              }
              stat="Average close rate jumps from 20% to 60%"
            />
            <FeatureCard
              icon={<TrendingUp style={{ width: 22, height: 22, color: "#FBBF24" }} />} color="#D97706"
              badge="COMING SOON" badgeColor="#FB923C"
              title="Lead Marketplace" subtitle="Turn every lead into money — even useless ones" subtitleColor="#A78BFA"
              desc="You spend hours finding leads. Some fit your business. Many don't. Right now those wasted leads make you $0. The marketplace changes that."
              bullets={["AI detects when a lead doesn't fit your business", "Automatically lists it in the ZarvioAI marketplace", "Other users who sell to that type buy it", "You earn money passively while you sleep", "ZarvioAI takes a small 10% platform fee"]}
              preview={
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {["You find lead", "Doesn't fit", "Listed", "You earn"].map((step, i, arr) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ background: "rgba(217,119,6,0.1)", border: "1px solid rgba(217,119,6,0.2)", borderRadius: 8, padding: "4px 10px", fontSize: 11, color: "#FBBF24" }}>{step}</span>
                      {i < arr.length - 1 && <ArrowRight style={{ width: 12, height: 12, color: "#4B5563" }} />}
                    </div>
                  ))}
                </div>
              }
              stat="$50 avg per lead · 48hr match · 10% fee"
            />
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <section style={{ background: "#0A0A0F", padding: "100px 0", borderTop: "1px solid #1E1E2E" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700 }}>What founders say about ZarvioAI</h2>
          </div>
          <div ref={socialRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {[
              { quote: "ZarvioAI found me 3 high-intent prospects in the first hour. I closed one of them for $18K the same week. This thing is insane.", name: "James K.", role: "Founder, DevFlow Agency" },
              { quote: "I used to spend 4 hours a day on outreach. Now I spend 20 minutes. ZarvioAI writes better emails than I ever could.", name: "Priya S.", role: "VP Sales, TechScale" },
              { quote: "The Deal Room told me exactly what my prospect would object to. I was prepared for everything. Closed a $35K deal.", name: "Marcus R.", role: "CEO, CloudBridge" },
            ].map((t, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 28 }}>
                <div style={{ color: "#FBBF24", fontSize: 16, marginBottom: 16 }}>⭐⭐⭐⭐⭐</div>
                <p style={{ color: "white", fontSize: 15, lineHeight: 1.7, fontStyle: "italic", marginBottom: 20 }}>"{t.quote}"</p>
                <div style={{ color: "white", fontSize: 13, fontWeight: 600 }}>{t.name}</div>
                <div style={{ color: "#6B7280", fontSize: 12 }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ background: "#0A0A0F", padding: "100px 0", borderTop: "1px solid #1E1E2E" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div ref={howWorksHeadRef} style={{ textAlign: "center", marginBottom: 80 }}>
            <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>HOW IT WORKS</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 56px)", fontWeight: 800, marginBottom: 20 }}>
              Zero to closed deal<br /><span className="text-grad">in under 60 minutes.</span>
            </h2>
            <p style={{ color: "#9CA3AF", fontSize: 18, maxWidth: 580, margin: "0 auto" }}>Upload your leads at 9am. Have a negotiation strategy by 9:05. Close the deal by lunch.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {[
              {
                ref: step1Ref, num: "01", gradient: "linear-gradient(135deg,#2563EB,#3B82F6)", time: "Takes 30 seconds",
                title: "Upload Your Leads",
                desc: "It starts with a simple CSV upload. Drop in your prospect list — names, companies, emails, titles — and ZarvioAI immediately scores every single one.",
                items: ["AI reads every lead's title and company", "Scores each one from 0–100 for deal potential", "Ranks them highest opportunity first", "Identifies decision makers vs gatekeepers", "Estimates company size and budget range"],
                preview: { icon: "📊", l1: "47 leads analyzed in 8 seconds", l2: "Top lead: Anna Schmidt · CEO · Score: 90", l3: "AI says: Contact her first. Decision maker." }
              },
              {
                ref: step2Ref, num: "02", gradient: "linear-gradient(135deg,#7C3AED,#A78BFA)", time: "Generated in 4 seconds",
                title: "AI Builds Your Complete Strategy",
                desc: "For every lead, ZarvioAI generates a complete intelligence brief. Not just a score — a full game plan for closing the deal.",
                items: ["Exact deal size prediction ($20K–$30K)", "Recommended first offer price", "Walk-away price — never undersell again", "Top 3 objections they will raise", "Word-for-word responses to each objection"],
                preview: { icon: "⚡", l1: "Strategy for Anna Schmidt", l2: "Deal range: $20K–$30K · First offer: $25,000", l3: "She will say: 'Too expensive' → here's your counter" }
              },
              {
                ref: step3Ref, num: "03", gradient: "linear-gradient(135deg,#059669,#34D399)", time: "Avg. time to close: 2.3 days",
                title: "Enter the Deal Room and Close",
                desc: "Armed with your complete AI strategy, open the Deal Room and execute. Every question they ask, every objection they raise — you're already prepared.",
                items: ["Full deal intelligence on one screen", "Live deal health score (updates in real time)", "One-click outreach — email or LinkedIn", "AI reply suggestions for their responses", "Auto-generated follow-up after close"],
                preview: { icon: "✅", l1: "Anna replied: 'This looks great. Start Monday?'", l2: "AI says: Strike now. Reply within 1 hour.", l3: "Accept $25K Deal ✓" }
              }
            ].map((step, i) => (
              <div key={i} ref={step.ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, alignItems: "center", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: "40px 48px" }}>
                <div>
                  <div style={{ fontSize: 72, fontWeight: 800, backgroundImage: step.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1, marginBottom: 12 }}>{step.num}</div>
                  <h3 style={{ fontSize: 26, fontWeight: 700, color: "white", marginBottom: 14 }}>{step.title}</h3>
                  <p style={{ color: "#9CA3AF", fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>{step.desc}</p>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                    {step.items.map((item, j) => (
                      <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "#D1D5DB" }}>
                        <Check style={{ width: 16, height: 16, color: "#34D399", marginTop: 2, flexShrink: 0 }} />{item}
                      </li>
                    ))}
                  </ul>
                  <span style={{ background: "rgba(5,150,105,0.15)", color: "#34D399", fontSize: 13, fontWeight: 600, padding: "4px 12px", borderRadius: 6 }}>{step.time}</span>
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 28 }}>
                  <div style={{ fontSize: 20, marginBottom: 12 }}>{step.preview.icon}</div>
                  <div style={{ color: "white", fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{step.preview.l1}</div>
                  <div style={{ color: "#9CA3AF", fontSize: 13, marginBottom: 8 }}>{step.preview.l2}</div>
                  <div style={{ color: "#D1D5DB", fontSize: 13, fontStyle: "italic" }}>{step.preview.l3}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FLYWHEEL ── */}
      <section id="flywheel" style={{ background: "#0F0F17", padding: "100px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "-200px", width: 500, height: 500, background: "rgba(37,99,235,0.06)", borderRadius: "50%", filter: "blur(80px)" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "-200px", width: 500, height: 500, background: "rgba(124,58,237,0.06)", borderRadius: "50%", filter: "blur(80px)" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", position: "relative" }}>
          <div ref={flywheelHeadRef} style={{ textAlign: "center", marginBottom: 80 }}>
            <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>THE ZARVIOAI FLYWHEEL</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 800, marginBottom: 16 }}>
              The more you use it,<br /><span className="text-grad">the more powerful it gets.</span>
            </h2>
            <p style={{ color: "#9CA3AF", fontSize: 17, maxWidth: 560, margin: "0 auto" }}>ZarvioAI isn't just a tool — it's a compounding system. Every action feeds the next.</p>
          </div>
          <div ref={flywheelCardsRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {[
              { num: "01", icon: <Radio style={{ width: 26, height: 26, color: "#60A5FA" }} />, accent: "#2563EB", title: "Find", sub: "Find the Right People at the Right Time", desc: "Lead Radar monitors buying signals 24/7. You know before anyone else when a company is ready to buy.", stats: ["10x faster", "3x accuracy", "90% less waste"] },
              { num: "02", icon: <Sparkles style={{ width: 26, height: 26, color: "#A78BFA" }} />, accent: "#7C3AED", title: "Close", sub: "Close Every Deal You Should Win", desc: "The AI Deal Room eliminates guessing. Before you contact anyone, you have their objections and the right price.", stats: ["3x close rate", "67% faster", "$0/suggestion"] },
              { num: "03", icon: <TrendingUp style={{ width: 26, height: 26, color: "#34D399" }} />, accent: "#059669", title: "Earn", sub: "Make Money from Every Lead — Even Bad Ones", desc: "Upload 100 leads. 60 are perfect for you. The other 40? Sold in the marketplace. You earn $50 per lead on average.", stats: ["$50 avg/lead", "48hr match", "$2K+/month"] },
              { num: "04", icon: <Rocket style={{ width: 26, height: 26, color: "#FBBF24" }} />, accent: "#D97706", title: "Grow", sub: "Build a Business That Runs Itself", desc: "ZarvioAI learns from every interaction. The more you use it, the smarter it gets about your specific business.", stats: ["1 = full team", "80% margin", "∞ scale"] },
            ].map((stage, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: 28, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, right: 0, width: 100, height: 100, background: stage.accent, opacity: 0.07, borderRadius: "50%", transform: "translate(30%,-30%)" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, background: stage.accent + "20", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>{stage.icon}</div>
                  <span style={{ fontSize: 36, fontWeight: 800, color: stage.accent, opacity: 0.3, lineHeight: 1 }}>{stage.num}</span>
                </div>
                <div style={{ color: stage.accent, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{stage.title}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 10, lineHeight: 1.3 }}>{stage.sub}</h3>
                <p style={{ color: "#9CA3AF", fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>{stage.desc}</p>
                <div style={{ display: "flex", gap: 12, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
                  {stage.stats.map((s, j) => <span key={j} style={{ color: "#34D399", fontSize: 12, fontWeight: 600 }}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40, color: "#3B82F6", fontSize: 14 }}>
            <RefreshCw style={{ width: 18, height: 18, display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            Each stage feeds the next. The flywheel spins faster every day.
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section style={{ background: "#0A0A0F", padding: "100px 0", borderTop: "1px solid #1E1E2E" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>
          <div ref={compHeadRef} style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>HOW WE COMPARE</div>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 44px)", fontWeight: 800 }}>ZarvioAI vs. the old way</h2>
          </div>
          <div ref={compTableRef} style={{ borderRadius: 20, overflow: "hidden", border: "1px solid #1E1E2E" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: "#111118", borderBottom: "1px solid #1E1E2E" }}>
              <div style={{ padding: "14px 24px", color: "#9CA3AF", fontSize: 13, fontWeight: 600 }}>Feature</div>
              <div style={{ padding: "14px 24px", color: "#EF4444", fontSize: 13, fontWeight: 600, borderLeft: "1px solid #1E1E2E" }}>Without ZarvioAI</div>
              <div style={{ padding: "14px 24px", background: "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.15))", color: "white", fontSize: 13, fontWeight: 600, borderLeft: "1px solid #1E1E2E" }}>With ZarvioAI ✓</div>
            </div>
            {[
              ["Finding leads", "Manual research 4hrs/day", "Automated, instant"],
              ["Who to call first", "Guessing based on gut", "AI ranked by close probability"],
              ["Deal size prediction", "Random number you make up", "AI calculated from company data"],
              ["Handling objections", "Wing it and hope", "Pre-prepared word-for-word responses"],
              ["Writing outreach", "1 hour per email", "AI personalised in 4 seconds"],
              ["Live call support", "You're on your own", "Ghost Closer whispers suggestions"],
              ["Wasted leads", "Deleted, worth $0", "Sold in marketplace, earn $50 each"],
              ["Cost", "$30K+/month for full team", "From $0/month"],
            ].map(([feature, without, withZ], i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)", borderTop: "1px solid #1E1E2E" }}>
                <div style={{ padding: "14px 24px", color: "#D1D5DB", fontSize: 14 }}>{feature}</div>
                <div style={{ padding: "14px 24px", borderLeft: "1px solid #1E1E2E", display: "flex", alignItems: "center", gap: 6 }}>
                  <X style={{ width: 13, height: 13, color: "#EF4444", flexShrink: 0 }} /><span style={{ color: "#6B7280", fontSize: 13 }}>{without}</span>
                </div>
                <div style={{ padding: "14px 24px", borderLeft: "1px solid #1E1E2E", display: "flex", alignItems: "center", gap: 6 }}>
                  <Check style={{ width: 13, height: 13, color: "#34D399", flexShrink: 0 }} /><span style={{ color: i === 7 ? "#34D399" : "#D1D5DB", fontSize: 13, fontWeight: i === 7 ? 700 : 400 }}>{withZ}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ background: "#0F0F17", padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div ref={pricingHeadRef} style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 46px)", fontWeight: 700, marginBottom: 20 }}>Simple, transparent pricing</h2>
            <div style={{ display: "inline-flex", background: "#111118", border: "1px solid #1E1E2E", borderRadius: 999, padding: 4, gap: 4 }}>
              {(["monthly", "annual"] as const).map(b => (
                <button key={b} onClick={() => setBilling(b)} style={{ padding: "8px 20px", borderRadius: 999, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 500, background: billing === b ? "linear-gradient(135deg, #2563EB, #7C3AED)" : "transparent", color: billing === b ? "white" : "#9CA3AF", transition: "all 0.2s" }}>
                  {b === "monthly" ? "Monthly" : "Annually (save 20%)"}
                </button>
              ))}
            </div>
          </div>
          <div ref={pricingCardsRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, alignItems: "start", maxWidth: 1050, margin: "0 auto" }}>
            {/* Free */}
            <div style={{ background: "#111118", border: "1px solid #1E1E2E", borderRadius: 24, padding: 32 }}>
              <h3 style={{ color: "#9CA3AF", fontSize: 18, fontWeight: 500, marginBottom: 8 }}>Free</h3>
              <div style={{ fontSize: 38, fontWeight: 700, marginBottom: 6 }}>$0<span style={{ fontSize: 15, color: "#6B7280", fontWeight: 400 }}>/month</span></div>
              <p style={{ color: "#9CA3AF", fontSize: 13, fontStyle: "italic", marginBottom: 24 }}>Perfect for solo founders getting started</p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {["50 leads per month", "AI Deal Room (3 per month)", "Lead scoring and ranking", "Basic outreach generator", "Analytics dashboard", "CSV import", "Community support"].map((f, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#D1D5DB" }}>
                    <CheckCircle2 style={{ width: 16, height: 16, color: "#2563EB", flexShrink: 0 }} />{f}
                  </li>
                ))}
              </ul>
              <Link href="/auth"><Button variant="outline" className="w-full" style={{ borderRadius: 999, height: 48, color: "white", borderColor: "rgba(255,255,255,0.2)" }}>Get Started</Button></Link>
            </div>
            {/* Pro */}
            <div style={{ background: "#111118", border: "2px solid #2563EB", borderRadius: 24, padding: 32, position: "relative", boxShadow: "0 0 40px rgba(37,99,235,0.15)" }}>
              <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #2563EB, #7C3AED)", color: "white", fontSize: 11, fontWeight: 700, padding: "4px 16px", borderRadius: 999, whiteSpace: "nowrap" }}>MOST POPULAR</div>
              <h3 style={{ color: "#60A5FA", fontSize: 18, fontWeight: 500, marginBottom: 8 }}>Pro</h3>
              <div style={{ fontSize: 38, fontWeight: 700, marginBottom: 4 }}>${proPrice}<span style={{ fontSize: 15, color: "#6B7280", fontWeight: 400 }}>/month</span></div>
              {billing === "annual" && <div style={{ color: "#9CA3AF", fontSize: 12, marginBottom: 4 }}>Billed annually</div>}
              <p style={{ color: "#9CA3AF", fontSize: 13, fontStyle: "italic", marginBottom: 24 }}>For founders serious about closing deals</p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
                {["Unlimited leads — no caps ever", "Unlimited AI Deal Rooms", "Email sending via Resend", "Advanced analytics + insights", "Lead Marketplace access (sell & buy)", "Priority email support (4hr response)", "Early access to Ghost Closer beta", "Early access to Lead Radar beta"].map((f, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#E5E7EB" }}>
                    <CheckCircle2 style={{ width: 16, height: 16, color: "#2563EB", flexShrink: 0 }} />{f}
                  </li>
                ))}
              </ul>
              <p style={{ color: "#34D399", fontSize: 12, marginBottom: 20 }}>Most popular for agencies and consultants</p>
              <Link href="/auth"><Button variant="gradient" className="w-full" style={{ borderRadius: 999, height: 48, fontSize: 16 }}>Start Pro Trial</Button></Link>
            </div>
            {/* Agency */}
            <div style={{ background: "#111118", border: "1px solid #1E1E2E", borderRadius: 24, padding: 32 }}>
              <h3 style={{ color: "#9CA3AF", fontSize: 18, fontWeight: 500, marginBottom: 8 }}>Agency</h3>
              <div style={{ fontSize: 38, fontWeight: 700, marginBottom: 4 }}>${agencyPrice}<span style={{ fontSize: 15, color: "#6B7280", fontWeight: 400 }}>/month</span></div>
              {billing === "annual" && <div style={{ color: "#9CA3AF", fontSize: 12, marginBottom: 4 }}>Billed annually</div>}
              <p style={{ color: "#9CA3AF", fontSize: 13, fontStyle: "italic", marginBottom: 24 }}>For teams and agencies scaling fast</p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {["AI Board Member weekly reports", "White label — your brand, your domain", "5 team member seats", "API access (10K requests/day)", "Dedicated account manager", "Ghost Closer — full access", "Lead Radar — full access", "Quarterly strategy call"].map((f, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#D1D5DB" }}>
                    <CheckCircle2 style={{ width: 16, height: 16, color: "#2563EB", flexShrink: 0 }} />{f}
                  </li>
                ))}
              </ul>
              <Link href="/auth"><Button variant="outline" className="w-full" style={{ borderRadius: 999, height: 48, color: "white", borderColor: "rgba(255,255,255,0.2)" }}>Contact Sales</Button></Link>
            </div>
          </div>
          {/* FAQ */}
          <div ref={faqRef} style={{ maxWidth: 760, margin: "80px auto 0" }}>
            <h3 style={{ fontSize: 28, fontWeight: 700, textAlign: "center", marginBottom: 40 }}>Frequently asked questions</h3>
            {[
              { q: "Is there really a free plan?", a: "Yes. Free forever. 50 leads/month, 3 Deal Rooms, basic analytics. No credit card required to start." },
              { q: "How does the Lead Marketplace work?", a: "When ZarvioAI detects a lead doesn't match your business profile, it offers to list it. Other users see it and can purchase. You earn money, they get a great lead. ZarvioAI takes a 10% platform fee." },
              { q: "What makes this different from Apollo?", a: "Apollo finds and contacts leads. ZarvioAI closes them. We give you deal intelligence, negotiation strategy, and live call support that Apollo doesn't touch. Plus the marketplace — completely unique." },
              { q: "Do I need technical skills?", a: "None. If you can upload a spreadsheet and click buttons, you can use ZarvioAI in full. Setup takes under 5 minutes." },
              { q: "What happens to my data?", a: "Your lead data is yours. We never share it, sell it, or use it to train AI models without explicit consent. Enterprise-grade encryption on everything." },
            ].map((item, i) => <FAQItem key={i} q={item.q} a={item.a} />)}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ background: "linear-gradient(135deg, #1E3A8A, #4C1D95)", borderRadius: 32, padding: "80px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(37,99,235,0.2)", filter: "blur(100px)", borderRadius: "50%" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 700, marginBottom: 20 }}>Your AI revenue team <span className="text-grad">is waiting.</span></h2>
              <p style={{ color: "rgba(219,234,254,0.8)", fontSize: 18, marginBottom: 40, maxWidth: 520, margin: "0 auto 40px" }}>Join thousands of founders replacing expensive sales teams with AI.</p>
              <Link href="/auth"><Button style={{ background: "white", color: "#1E3A8A", fontSize: 18, height: 56, padding: "0 40px", borderRadius: 999, fontWeight: 600 }}>Start for Free <ChevronRight style={{ width: 20, height: 20, marginLeft: 8 }} /></Button></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#0A0A0F", borderTop: "1px solid #1E1E2E", padding: "80px 24px 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 48, marginBottom: 60 }}>
            <div style={{ gridColumn: "span 2" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #2563EB, #7C3AED)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontWeight: 800, fontSize: 18, lineHeight: 1 }}>Z</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: 18 }}>ZarvioAI</span>
              </div>
              <p style={{ color: "#6B7280", fontSize: 14, lineHeight: 1.7, maxWidth: 260 }}>The AI revenue team for every business on earth.</p>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                {[<Twitter style={{ width: 15, height: 15 }} />, <Linkedin style={{ width: 15, height: 15 }} />, <Github style={{ width: 15, height: 15 }} />].map((icon, i) => (
                  <button key={i} style={{ width: 38, height: 38, borderRadius: "50%", border: "1px solid #1E1E2E", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7280" }}>{icon}</button>
                ))}
              </div>
            </div>
            {[
              { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "/pricing" }, { label: "Roadmap", href: "/roadmap" }, { label: "Changelog", href: "#" }] },
              { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Blog", href: "#" }, { label: "Careers", href: "#" }, { label: "Contact", href: "/contact" }] },
              { title: "Legal", links: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }, { label: "Security", href: "#" }] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontWeight: 600, marginBottom: 20, color: "white", fontSize: 14 }}>{col.title}</h4>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                  {col.links.map((link, j) => <li key={j}><a href={link.href} style={{ color: "#6B7280", fontSize: 14, textDecoration: "none" }}>{link.label}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #1E1E2E", paddingTop: 32, display: "flex", justifyContent: "space-between", color: "#4B5563", fontSize: 14, flexWrap: "wrap", gap: 16 }}>
            <div>© 2025 ZarvioAI. Built for the builders.</div>
            <div>Made with ❤️ for founders</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
