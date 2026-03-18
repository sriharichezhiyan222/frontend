import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, CheckCircle2, ChevronRight, Github, Twitter, Linkedin, Radio, Sparkles, Shield, TrendingUp, X, Check, ChevronDown, RefreshCw, Rocket, ArrowRight, BarChart3, Users } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────── WIREFRAME SPHERE ─────────────────── */
function WireframeSphere() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>{`
          @keyframes rotateSphere { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          .sphere-ring { animation: rotateSphere linear infinite; transform-origin: 200px 200px; }
          .sphere-ring-1 { animation-duration: 8s; }
          .sphere-ring-2 { animation-duration: 12s; animation-direction: reverse; }
          .sphere-ring-3 { animation-duration: 16s; }
          .sphere-ring-4 { animation-duration: 20s; animation-direction: reverse; }
        `}</style>
      </defs>
      <circle cx="200" cy="200" r="150" fill="none" stroke="#2563EB" strokeWidth="0.5" strokeOpacity="0.6"/>
      <ellipse className="sphere-ring sphere-ring-1" cx="200" cy="200" rx="150" ry="40" fill="none" stroke="#2563EB" strokeWidth="0.8" strokeOpacity="0.5"/>
      <ellipse className="sphere-ring sphere-ring-2" cx="200" cy="200" rx="150" ry="70" fill="none" stroke="#3B82F6" strokeWidth="0.8" strokeOpacity="0.4"/>
      <ellipse className="sphere-ring sphere-ring-3" cx="200" cy="200" rx="150" ry="110" fill="none" stroke="#60A5FA" strokeWidth="0.8" strokeOpacity="0.3"/>
      <ellipse className="sphere-ring sphere-ring-4" cx="200" cy="200" rx="150" ry="145" fill="none" stroke="#93C5FD" strokeWidth="0.6" strokeOpacity="0.2"/>
      <ellipse cx="200" cy="200" rx="40" ry="150" fill="none" stroke="#2563EB" strokeWidth="0.8" strokeOpacity="0.5"/>
      <ellipse cx="200" cy="200" rx="80" ry="150" fill="none" stroke="#3B82F6" strokeWidth="0.6" strokeOpacity="0.35"/>
      <ellipse cx="200" cy="200" rx="120" ry="150" fill="none" stroke="#60A5FA" strokeWidth="0.6" strokeOpacity="0.25"/>
    </svg>
  );
}

/* ─────────────────── LOADING SCREEN ─────────────────── */
function LoadingScreen({ onDone }: { onDone: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const barFillRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const text = "ZarvioAI";

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { onDone(); return; }

    const tl = gsap.timeline();
    tl.fromTo(iconRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" })
      .fromTo(lettersRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }, "+=0.1")
      .fromTo(barFillRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power2.inOut", transformOrigin: "left center" }, "+=0.1")
      .fromTo(taglineRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 }, "+=0.1")
      .to(overlayRef.current, { opacity: 0, scale: 1.05, duration: 0.6, ease: "power2.inOut", onComplete: onDone }, "+=0.5");
  }, [onDone]);

  return (
    <div ref={overlayRef} style={{ position: "fixed", inset: 0, background: "#0A0A0F", zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" }}>
      <div ref={iconRef} style={{ opacity: 0 }}>
        <div style={{ width: 64, height: 64, background: "linear-gradient(135deg, #2563EB, #7C3AED)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "white", fontSize: 28, fontWeight: 800, lineHeight: 1 }}>Z</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 2 }}>
        {text.split("").map((ch, i) => (
          <span key={i} ref={el => { if (el) lettersRef.current[i] = el; }} style={{ color: "white", fontSize: 32, fontWeight: 800, opacity: 0, display: "inline-block" }}>{ch}</span>
        ))}
      </div>
      <div style={{ width: 200, height: 2, background: "rgba(255,255,255,0.1)", borderRadius: 2, overflow: "hidden" }}>
        <div ref={barFillRef} style={{ height: "100%", background: "linear-gradient(90deg, #2563EB, #7C3AED)", transform: "scaleX(0)" }} />
      </div>
      <div ref={taglineRef} style={{ color: "#9CA3AF", fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0 }}>The AI Revenue Team</div>
    </div>
  );
}

/* ─────────────────── CUSTOM CURSOR ─────────────────── */
function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const outerX = useRef(0);
  const outerY = useRef(0);

  useEffect(() => {
    if (window.innerWidth < 1024) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    document.body.style.cursor = "none";

    const onMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      if (innerRef.current) {
        innerRef.current.style.left = e.clientX + "px";
        innerRef.current.style.top = e.clientY + "px";
      }
    };

    const tick = () => {
      outerX.current += (mouseX.current - outerX.current) * 0.12;
      outerY.current += (mouseY.current - outerY.current) * 0.12;
      if (outerRef.current) {
        outerRef.current.style.left = outerX.current + "px";
        outerRef.current.style.top = outerY.current + "px";
      }
      requestAnimationFrame(tick);
    };
    tick();

    const onClick = () => {
      if (!outerRef.current) return;
      gsap.fromTo(outerRef.current, { scale: 1 }, { scale: 1.5, duration: 0.15, yoyo: true, repeat: 1 });
    };

    const onEnterBtn = () => {
      if (!outerRef.current || !innerRef.current) return;
      gsap.to(outerRef.current, { width: 60, height: 60, background: "rgba(37,99,235,0.15)", marginLeft: -30, marginTop: -30, duration: 0.2 });
      innerRef.current.style.opacity = "0";
    };
    const onLeaveBtn = () => {
      if (!outerRef.current || !innerRef.current) return;
      gsap.to(outerRef.current, { width: 40, height: 40, background: "transparent", marginLeft: -20, marginTop: -20, duration: 0.2 });
      innerRef.current.style.opacity = "1";
    };
    const onEnterCard = () => {
      if (!outerRef.current) return;
      gsap.to(outerRef.current, { width: 80, height: 80, borderStyle: "dashed", marginLeft: -40, marginTop: -40, duration: 0.2 });
    };
    const onLeaveCard = () => {
      if (!outerRef.current) return;
      gsap.to(outerRef.current, { width: 40, height: 40, borderStyle: "solid", marginLeft: -20, marginTop: -20, duration: 0.2 });
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("click", onClick);
    document.querySelectorAll("button, a").forEach(el => {
      el.addEventListener("mouseenter", onEnterBtn);
      el.addEventListener("mouseleave", onLeaveBtn);
    });
    document.querySelectorAll("[data-cursor-card]").forEach(el => {
      el.addEventListener("mouseenter", onEnterCard);
      el.addEventListener("mouseleave", onLeaveCard);
    });

    return () => {
      document.body.style.cursor = "";
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <div ref={outerRef} style={{ position: "fixed", width: 40, height: 40, marginLeft: -20, marginTop: -20, border: "1.5px solid rgba(37,99,235,0.6)", borderRadius: "50%", pointerEvents: "none", zIndex: 9998, willChange: "transform", transition: "width 0.2s, height 0.2s, background 0.2s, border-color 0.2s" }} />
      <div ref={innerRef} style={{ position: "fixed", width: 8, height: 8, marginLeft: -4, marginTop: -4, background: "#2563EB", borderRadius: "50%", pointerEvents: "none", zIndex: 9998, willChange: "transform", transition: "opacity 0.1s" }} />
    </>
  );
}

/* ─────────────────── SCROLL PROGRESS DOTS ─────────────────── */
const SECTIONS = ["hero", "ticker", "features", "how-it-works", "flywheel", "comparison", "pricing"];
function ScrollDots() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observers = SECTIONS.map((id, i) => {
      const el = document.getElementById(`section-${id}`);
      if (!el) return null;
      const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setActive(i); }, { threshold: 0.4 });
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(`section-${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ position: "fixed", right: 24, top: "50%", transform: "translateY(-50%)", zIndex: 999, display: "flex", flexDirection: "column", gap: 10 }}>
      {SECTIONS.map((id, i) => (
        <button key={id} onClick={() => scrollTo(id)} style={{ width: 8, height: 8, borderRadius: "50%", border: "1.5px solid", borderColor: active === i ? "#2563EB" : "#2A2A3E", background: active === i ? "#2563EB" : "transparent", cursor: "pointer", padding: 0, transition: "all 0.3s" }} />
      ))}
    </div>
  );
}

/* ─────────────────── TICKER ─────────────────── */
function Ticker() {
  const items = [
    { text: "🔥 Anna Schmidt just closed ", highlight: "$25K deal" },
    { text: "⚡ Michael Chang replied in ", highlight: "2 hours" },
    { text: "🎯 Sarah Jenkins scored ", highlight: "HIGH 90" },
    { text: "💰 5 deals closed via ZarvioAI today" },
    { text: "📈 Pipeline up ", highlight: "40%" },
    { text: "🤝 David Miller entered Deal Room" },
    { text: "🚀 TechCorp closed ", highlight: "$18K" },
    { text: "⭐ Marcus replied within ", highlight: "1 hour" },
  ];
  const repeated = [...items, ...items, ...items];

  return (
    <div id="section-ticker" style={{ background: "#0F0F17", height: 48, overflow: "hidden", borderTop: "1px solid #1E1E2E", borderBottom: "1px solid #1E1E2E", display: "flex", alignItems: "center" }}>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.33%); } }
        .ticker-track { display: flex; animation: marquee 40s linear infinite; width: max-content; }
        .ticker-wrap:hover .ticker-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .ticker-track { animation: none; } }
      `}</style>
      <div className="ticker-wrap" style={{ overflow: "hidden", width: "100%" }}>
        <div className="ticker-track">
          {repeated.map((item, i) => (
            <span key={i} style={{ whiteSpace: "nowrap", fontSize: 13, color: "#9CA3AF", margin: "0 32px" }}>
              {item.text}
              {item.highlight && <strong style={{ color: item.highlight.includes("$") ? "#34D399" : "white" }}>{item.highlight}</strong>}
              {i < repeated.length - 1 && <span style={{ color: "#2563EB", marginLeft: 32 }}>·</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── FAQ ACCORDION ─────────────────── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #1E1E2E" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", background: "none", border: "none", cursor: "pointer", color: "white", textAlign: "left", fontSize: 16, fontWeight: 500 }}>
        {q}
        <ChevronDown style={{ width: 18, height: 18, color: "#9CA3AF", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.3s", flexShrink: 0 }} />
      </button>
      {open && <p style={{ color: "#9CA3AF", fontSize: 15, lineHeight: 1.7, paddingBottom: 20, margin: 0 }}>{a}</p>}
    </div>
  );
}

/* ─────────────────── NAV HOVER PREVIEW ─────────────────── */
function NavPreview({ type }: { type: "features" | "how-it-works" | "pricing" }) {
  const style: React.CSSProperties = {
    position: "absolute", top: 64, left: "50%", transform: "translateX(-50%)",
    background: "rgba(17,17,24,0.97)", border: "1px solid #2A2A3E",
    borderRadius: 16, padding: 24, backdropFilter: "blur(20px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.6)", minWidth: 280, zIndex: 999,
    animation: "navPreviewIn 0.2s ease forwards",
  };
  return (
    <>
      <style>{`@keyframes navPreviewIn { from { opacity:0; transform: translateX(-50%) translateY(-10px); } to { opacity:1; transform: translateX(-50%) translateY(0); } }`}</style>
      <div style={style}>
        {type === "features" && (
          <>
            <div style={{ color: "white", fontSize: 14, fontWeight: 600, marginBottom: 14 }}>What ZarvioAI does</div>
            {[
              { dot: "#2563EB", text: "Lead Radar — finds buyers automatically" },
              { dot: "#7C3AED", text: "AI Deal Room — closes deals for you" },
              { dot: "#059669", text: "Ghost Closer — live call co-pilot" },
              { dot: "#D97706", text: "Lead Marketplace — sell unused leads" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.dot, flexShrink: 0 }} />
                <span style={{ color: "#D1D5DB", fontSize: 13 }}>{item.text}</span>
              </div>
            ))}
            <a href="#features" style={{ color: "#2563EB", fontSize: 13, textDecoration: "none", display: "block", marginTop: 14 }}>All features →</a>
          </>
        )}
        {type === "how-it-works" && (
          <>
            <div style={{ color: "white", fontSize: 14, fontWeight: 600, marginBottom: 14 }}>3 steps to close more deals</div>
            {[
              { icon: "⬆", step: "Upload your leads" },
              { icon: "⚡", step: "AI builds your strategy" },
              { icon: "🏆", step: "Close with confidence" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                <span style={{ color: "#D1D5DB", fontSize: 13 }}>{item.step}</span>
                {i < 2 && <ArrowRight style={{ width: 14, height: 14, color: "#4B5563", marginLeft: "auto" }} />}
              </div>
            ))}
          </>
        )}
        {type === "pricing" && (
          <>
            <div style={{ color: "white", fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Simple pricing</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              {[{ label: "Free", price: "$0" }, { label: "Pro", price: "$49" }, { label: "Agency", price: "$149" }].map((tier, i) => (
                <div key={i} style={{ flex: 1, background: i === 1 ? "rgba(37,99,235,0.15)" : "rgba(255,255,255,0.04)", border: `1px solid ${i === 1 ? "#2563EB" : "#2A2A3E"}`, borderRadius: 10, padding: "8px 6px", textAlign: "center" }}>
                  <div style={{ color: "white", fontSize: 11, fontWeight: 600 }}>{tier.label}</div>
                  <div style={{ color: i === 1 ? "#60A5FA" : "#9CA3AF", fontSize: 13, fontWeight: 700 }}>{tier.price}</div>
                </div>
              ))}
            </div>
            <div style={{ color: "#6B7280", fontSize: 12 }}>Start free, no card needed</div>
          </>
        )}
      </div>
    </>
  );
}

/* ─────────────────── MAIN LANDING ─────────────────── */
export default function Landing() {
  const [loaded, setLoaded] = useState(false);
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const h1aRef = useRef<HTMLSpanElement>(null);
  const h1bRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const orbRef1 = useRef<HTMLDivElement>(null);
  const orbRef2 = useRef<HTMLDivElement>(null);

  /* After loader done, fire entrance animations */
  const handleDone = () => {
    if (overlayRef.current) overlayRef.current.style.display = "none";
    setLoaded(true);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { gsap.set([badgeRef.current, h1aRef.current, h1bRef.current, subRef.current, btnsRef.current, statsRef.current], { opacity: 1, x: 0, y: 0, scale: 1 }); return; }
    const delay = 0.2;
    gsap.fromTo(badgeRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6, delay });
    gsap.fromTo(h1aRef.current, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.8, delay: delay + 0.2 });
    gsap.fromTo(h1bRef.current, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.8, delay: delay + 0.4 });
    gsap.fromTo(subRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, delay: delay + 0.7 });
    gsap.fromTo(btnsRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5, delay: delay + 1.0 });
    gsap.fromTo(statsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: delay + 1.2 });

    setTimeout(() => {
      /* Scroll-triggered animations */
      gsap.utils.toArray<HTMLElement>("[data-anim='fade-up']").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" }
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-anim='fade-up-stagger']").forEach((parent) => {
        const children = parent.children;
        gsap.fromTo(children, { opacity: 0, y: 60, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15, ease: "power2.out",
          scrollTrigger: { trigger: parent, start: "top 75%", toggleActions: "play none none none" }
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-anim='table-row']").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5, delay: i * 0.08, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" }
        });
      });

      /* Parallax orbs */
      if (heroRef.current) {
        gsap.to(orbRef1.current, { yPercent: -30, ease: "none", scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(orbRef2.current, { yPercent: 20, ease: "none", scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: true } });
      }

      ScrollTrigger.refresh();
    }, 500);
  };

  const overlayRef = useRef<HTMLDivElement>(null);

  const proPrice = billing === "monthly" ? 49 : 39;
  const agencyPrice = billing === "monthly" ? 149 : 119;

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white selection:bg-blue-500/30">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .landing-hero-badge, .landing-h1a, .landing-h1b, .landing-sub, .landing-btns, .landing-stats { opacity: 0; }
        }
        @media (max-width: 767px) {
          .snap-section { scroll-snap-align: unset !important; }
        }
        .snap-container { scroll-snap-type: y mandatory; overflow-y: scroll; height: 100vh; scroll-behavior: smooth; }
        @media (max-width: 767px) { .snap-container { scroll-snap-type: none; height: auto; overflow-y: auto; } }
        .snap-section { scroll-snap-align: start; min-height: 100vh; overflow: hidden; }
        .ticker-comp-logo { display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border: 1px solid #2A2A3E; border-radius: 999px; color: #9CA3AF; font-size: 13px; white-space: nowrap; }
        @keyframes marquee2 { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .trusted-track { display: flex; gap: 12px; animation: marquee2 30s linear infinite; width: max-content; }
        .trusted-wrap:hover .trusted-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .trusted-track { animation: none; } }
      `}</style>

      {/* Loading Screen */}
      <div ref={overlayRef}>
        <LoadingScreen onDone={handleDone} />
      </div>

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Scroll Progress Dots */}
      {loaded && <ScrollDots />}

      {/* ── NAVBAR ── */}
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 500, borderBottom: "1px solid rgba(255,255,255,0.05)", background: "rgba(10,10,15,0.85)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #2563EB, #7C3AED)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontWeight: 800, fontSize: 18, lineHeight: 1 }}>Z</span>
            </div>
            <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" }}>ZarvioAI</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 32, fontSize: 14, fontWeight: 500, color: "#9CA3AF", position: "relative" }} className="hidden md:flex">
            {(["Features", "How it works", "Pricing"] as const).map(label => {
              const key = label.toLowerCase().replace(/ /g, "-") as "features" | "how-it-works" | "pricing";
              return (
                <div key={label} style={{ position: "relative" }} onMouseEnter={() => setActiveNav(key)} onMouseLeave={() => setActiveNav(null)}>
                  <a href={`#section-${key}`} style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "white")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#9CA3AF")}>{label}</a>
                  {activeNav === key && <NavPreview type={key} />}
                </div>
              );
            })}
            <Link href="/about" style={{ color: "#9CA3AF", textDecoration: "none" }}>About</Link>
            <Link href="/roadmap" style={{ color: "#9CA3AF", textDecoration: "none" }}>Roadmap</Link>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Link href="/auth" style={{ fontSize: 14, fontWeight: 500, color: "#D1D5DB", textDecoration: "none" }} className="hidden sm:block">Sign in</Link>
            <Link href="/auth">
              <Button variant="gradient" size="pill">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="snap-container" ref={mainRef}>

        {/* ── HERO ── */}
        <section id="section-hero" className="snap-section" ref={heroRef} style={{ position: "relative", paddingTop: 160, paddingBottom: 80, display: "flex", alignItems: "center" }}>
          {/* Background layers */}
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, #80808012 1px, transparent 1px), linear-gradient(to bottom, #80808012 1px, transparent 1px)", backgroundSize: "24px 24px", maskImage: "radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%)" }} />
          <div ref={orbRef1} style={{ position: "absolute", top: 0, right: 0, width: 500, height: 500, background: "rgba(124,58,237,0.2)", borderRadius: "50%", filter: "blur(120px)", pointerEvents: "none", willChange: "transform" }} />
          <div ref={orbRef2} style={{ position: "absolute", bottom: 0, left: 0, width: 500, height: 500, background: "rgba(37,99,235,0.2)", borderRadius: "50%", filter: "blur(120px)", pointerEvents: "none", willChange: "transform" }} />
          <div style={{ position: "absolute", inset: 0, zIndex: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
            <div style={{ width: 500, height: 500 }}><WireframeSphere /></div>
          </div>

          <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center", width: "100%" }}>
            <div ref={badgeRef} className="landing-hero-badge" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 999, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", marginBottom: 32 }}>
              <Zap style={{ width: 16, height: 16, color: "#60A5FA" }} />
              <span style={{ fontSize: 14, fontWeight: 500, color: "#D1D5DB" }}>The AI Revenue Team for Every Business</span>
            </div>

            <h1 style={{ fontSize: "clamp(40px, 8vw, 88px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 24 }}>
              <span ref={h1aRef} className="landing-h1a" style={{ display: "block" }}>Your AI Revenue Team.</span>
              <span ref={h1bRef} className="landing-h1b text-gradient" style={{ display: "block" }}>Always Closing.</span>
            </h1>

            <p ref={subRef} className="landing-sub" style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "#9CA3AF", maxWidth: 640, margin: "0 auto 40px", lineHeight: 1.7 }}>
              Join thousands of founders replacing expensive sales teams with AI. Find leads, negotiate deals, and close revenue automatically.
            </p>

            <div ref={btnsRef} className="landing-btns" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 64 }}>
              <Link href="/auth">
                <Button variant="gradient" size="lg" style={{ fontSize: 18, padding: "0 40px", height: 56, borderRadius: 999 }}>
                  Start for Free <ChevronRight style={{ width: 20, height: 20, marginLeft: 8 }} />
                </Button>
              </Link>
              <Button variant="outline" size="lg" style={{ fontSize: 18, padding: "0 40px", height: 56, borderRadius: 999, borderColor: "rgba(255,255,255,0.2)", color: "white" }}>
                Watch Demo ▶
              </Button>
            </div>

            <div ref={statsRef} className="landing-stats" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, maxWidth: 700, margin: "0 auto 48px", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 40 }}>
              {[{ val: "10,000+", label: "Leads Analyzed" }, { val: "3x", label: "Higher Close Rate" }, { val: "$2M+", label: "Pipeline Generated" }].map((s, i) => (
                <div key={i}>
                  <div style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700, color: "white", marginBottom: 4 }}>{s.val}</div>
                  <div style={{ fontSize: 14, color: "#9CA3AF" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Trusted by ticker */}
            <div style={{ marginTop: 16 }}>
              <div style={{ color: "#6B7280", fontSize: 12, textAlign: "center", marginBottom: 14, letterSpacing: "0.05em" }}>TRUSTED BY FOUNDERS AT</div>
              <div className="trusted-wrap" style={{ overflow: "hidden" }}>
                <div className="trusted-track">
                  {[..."SaaS Startups · Consulting Agencies · Fintech Companies · IT Services · Marketing Agencies · E-commerce Brands · Healthcare Tech · AI Companies ·".split(" · "),...
                  "SaaS Startups · Consulting Agencies · Fintech Companies · IT Services · Marketing Agencies · E-commerce Brands · Healthcare Tech · AI Companies ·".split(" · ")].map((item, i) => (
                    <span key={i} className="ticker-comp-logo">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TICKER ── */}
        <Ticker />

        {/* ── FEATURES ── */}
        <section id="section-features" className="snap-section" style={{ background: "#0F0F17", padding: "100px 0" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
            <div data-anim="fade-up" style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, marginBottom: 16 }}>
                Everything your revenue team does. <span className="text-gradient">Automated.</span>
              </h2>
            </div>

            <div data-anim="fade-up-stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>

              {/* Card 1 — Lead Radar */}
              <div data-cursor-card style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: 36, transition: "all 0.3s", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(37,99,235,0.4)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(37,99,235,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, background: "rgba(37,99,235,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Radio style={{ width: 22, height: 22, color: "#60A5FA" }} />
                  </div>
                  <span style={{ background: "rgba(234,88,12,0.15)", color: "#FB923C", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", padding: "3px 8px", borderRadius: 4 }}>COMING SOON</span>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "white", marginBottom: 6 }}>Lead Radar</h3>
                <p style={{ color: "#3B82F6", fontSize: 14, marginBottom: 16, fontWeight: 500 }}>Never miss a buying signal again</p>
                <p style={{ color: "#9CA3AF", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>Most sales teams waste 80% of their time contacting people who aren't ready to buy. Lead Radar changes this completely.</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "flex", flexDirection: "column", gap: 8 }}>
                  {["Monitors LinkedIn, news, and job boards 24/7", "Detects funding announcements instantly", "Alerts you when a company hires a new VP", "Flags when prospects post about pain points"].map((item, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#D1D5DB" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#2563EB", marginTop: 5, flexShrink: 0 }} />{item}
                    </li>
                  ))}
                </ul>
                <div style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.15)", borderRadius: 12, padding: 14, marginBottom: 16 }}>
                  <div style={{ fontSize: 12, color: "#60A5FA", marginBottom: 6 }}>📡 New signal detected</div>
                  <div style={{ fontSize: 13, color: "#E5E7EB", marginBottom: 4 }}>TechCorp just raised Series B — $12M</div>
                  <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 8 }}>CTO is actively hiring sales tools</div>
                  <span style={{ background: "#059669", color: "white", fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 4 }}>High intent</span>
                </div>
                <p style={{ color: "#34D399", fontSize: 13, margin: 0 }}>Catch buyers 3x earlier than competitors</p>
              </div>

              {/* Card 2 — AI Deal Room */}
              <div data-cursor-card style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: 36, transition: "all 0.3s", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(124,58,237,0.4)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(124,58,237,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, background: "rgba(124,58,237,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Sparkles style={{ width: 22, height: 22, color: "#A78BFA" }} />
                  </div>
                  <span style={{ background: "rgba(5,150,105,0.15)", color: "#34D399", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", padding: "3px 8px", borderRadius: 4 }}>LIVE NOW</span>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "white", marginBottom: 6 }}>AI Deal Room</h3>
                <p style={{ color: "#34D399", fontSize: 14, marginBottom: 16, fontWeight: 500 }}>Your complete deal-closing command center</p>
                <p style={{ color: "#9CA3AF", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>Stop going into deals blind. The AI Deal Room gives you a complete intelligence brief on every prospect before you say a single word.</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "flex", flexDirection: "column", gap: 8 }}>
                  {["Predicts exact deal size based on company data", "Generates first offer and walk-away price", "Lists every objection they will raise", "Tells you exactly how to overcome each one", "Writes your opening pitch line"].map((item, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#D1D5DB" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#7C3AED", marginTop: 5, flexShrink: 0 }} />{item}
                    </li>
                  ))}
                </ul>
                <div style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 12, padding: 14, marginBottom: 16 }}>
                  <div style={{ fontSize: 13, color: "white", fontWeight: 600, marginBottom: 4 }}>Anna Schmidt · CEO · SkyLayer Consulting</div>
                  <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 4 }}>Deal size: $20K–$30K · Health: 92%</div>
                  <div style={{ fontSize: 12, color: "#D1D5DB", marginBottom: 8 }}>Top objection: Implementation time</div>
                  <span style={{ color: "#A78BFA", fontSize: 12, fontWeight: 600 }}>How to win: Offer phased rollout →</span>
                </div>
                <p style={{ color: "#34D399", fontSize: 13, margin: 0 }}>Users close 3x more deals using AI Deal Room</p>
              </div>

              {/* Card 3 — Ghost Closer */}
              <div data-cursor-card style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: 36, transition: "all 0.3s", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(16,185,129,0.4)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(16,185,129,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, background: "rgba(16,185,129,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Shield style={{ width: 22, height: 22, color: "#34D399" }} />
                  </div>
                  <span style={{ background: "rgba(234,88,12,0.15)", color: "#FB923C", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", padding: "3px 8px", borderRadius: 4 }}>COMING SOON</span>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "white", marginBottom: 6 }}>Ghost Closer</h3>
                <p style={{ color: "#3B82F6", fontSize: 14, marginBottom: 16, fontWeight: 500 }}>A senior closer whispering in your ear</p>
                <p style={{ color: "#9CA3AF", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>What if you had a world-class sales coach listening to every call and telling you exactly what to say in real time? That's Ghost Closer.</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "flex", flexDirection: "column", gap: 8 }}>
                  {["Listens to your live sales call in real time", "Instantly suggests the perfect response to objections", "Detects buying signals in their voice", "Alerts you when to go for the close", "Drafts follow-up email as you speak"].map((item, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#D1D5DB" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#059669", marginTop: 5, flexShrink: 0 }} />{item}
                    </li>
                  ))}
                </ul>
                <div style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 12, padding: 14, marginBottom: 16 }}>
                  <div style={{ fontSize: 11, color: "#A78BFA", marginBottom: 6 }}>👻 Ghost Closer — Live</div>
                  <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 6 }}>Prospect said: "We're already using Apollo..."</div>
                  <div style={{ fontSize: 12, color: "#E5E7EB", marginBottom: 8, fontStyle: "italic" }}>AI: "Apollo just cut their data accuracy by 40% last quarter. Our data is 3x more accurate."</div>
                  <span style={{ background: "rgba(124,58,237,0.4)", color: "white", fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 4 }}>Objection handled</span>
                </div>
                <p style={{ color: "#34D399", fontSize: 13, margin: 0 }}>Average close rate jumps from 20% to 60%</p>
              </div>

              {/* Card 4 — Lead Marketplace */}
              <div data-cursor-card style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: 36, transition: "all 0.3s", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(217,119,6,0.4)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(217,119,6,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, background: "rgba(217,119,6,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <TrendingUp style={{ width: 22, height: 22, color: "#FBBF24" }} />
                  </div>
                  <span style={{ background: "rgba(234,88,12,0.15)", color: "#FB923C", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", padding: "3px 8px", borderRadius: 4 }}>COMING SOON</span>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "white", marginBottom: 6 }}>Lead Marketplace</h3>
                <p style={{ color: "#A78BFA", fontSize: 14, marginBottom: 16, fontWeight: 500 }}>Turn every lead into money — even useless ones</p>
                <p style={{ color: "#9CA3AF", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>You spend hours finding leads. Some fit your business. Many don't. Right now those wasted leads make you $0. The marketplace changes that.</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "flex", flexDirection: "column", gap: 8 }}>
                  {["AI detects when a lead doesn't fit your business", "Automatically lists it in the ZarvioAI marketplace", "Other users who sell to that type buy it", "You earn money passively while you sleep", "ZarvioAI takes a small 10% platform fee"].map((item, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#D1D5DB" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#D97706", marginTop: 5, flexShrink: 0 }} />{item}
                    </li>
                  ))}
                </ul>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                  {["You find lead", "Doesn't fit", "Listed", "You earn"].map((step, i, arr) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ background: "rgba(217,119,6,0.1)", border: "1px solid rgba(217,119,6,0.2)", borderRadius: 8, padding: "4px 10px", fontSize: 12, color: "#FBBF24" }}>{step}</span>
                      {i < arr.length - 1 && <ArrowRight style={{ width: 12, height: 12, color: "#4B5563" }} />}
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 20 }}>
                  {[{ val: "$50", label: "avg per lead" }, { val: "48hr", label: "match time" }, { val: "10%", label: "platform fee" }].map((s, i) => (
                    <div key={i}><div style={{ color: "#34D399", fontWeight: 700, fontSize: 14 }}>{s.val}</div><div style={{ color: "#6B7280", fontSize: 11 }}>{s.label}</div></div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── SOCIAL PROOF ── */}
        <section style={{ background: "#0A0A0F", padding: "100px 0", borderTop: "1px solid #1E1E2E" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
            <div data-anim="fade-up" style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 700 }}>What founders say about ZarvioAI</h2>
            </div>
            <div data-anim="fade-up-stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
              {[
                { quote: "ZarvioAI found me 3 high-intent prospects in the first hour. I closed one of them for $18K the same week. This thing is insane.", name: "James K.", role: "Founder, DevFlow Agency" },
                { quote: "I used to spend 4 hours a day on outreach. Now I spend 20 minutes. ZarvioAI writes better emails than I ever could.", name: "Priya S.", role: "VP Sales, TechScale" },
                { quote: "The Deal Room told me exactly what my prospect would object to. I was prepared for everything. Closed a $35K deal.", name: "Marcus R.", role: "CEO, CloudBridge" },
              ].map((t, i) => (
                <div key={i} data-cursor-card style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 28 }}>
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
        <section id="section-how-it-works" className="snap-section" style={{ background: "#0A0A0F", padding: "100px 0" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
            <div data-anim="fade-up" style={{ textAlign: "center", marginBottom: 80 }}>
              <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>HOW IT WORKS</div>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 800, marginBottom: 20 }}>
                Zero to closed deal<br /><span className="text-gradient">in under 60 minutes.</span>
              </h2>
              <p style={{ color: "#9CA3AF", fontSize: 18, maxWidth: 600, margin: "0 auto" }}>Upload your leads at 9am. Have a negotiation strategy by 9:05. Close the deal by lunch.</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
              {[
                {
                  num: "01", gradient: "linear-gradient(135deg, #2563EB, #3B82F6)", icon: "⬆",
                  title: "Upload Your Leads", time: "Takes 30 seconds",
                  desc: "It starts with a simple CSV upload. Drop in your prospect list — names, companies, emails, titles — and ZarvioAI immediately gets to work scoring every single one.",
                  items: ["AI reads every lead's title and company", "Scores each one from 0–100 for deal potential", "Ranks them highest opportunity first", "Identifies decision makers vs gatekeepers", "Estimates company size and budget range"],
                  preview: { icon: "📊", line1: "47 leads analyzed in 8 seconds", line2: "Top lead: Anna Schmidt · CEO · Score: 90", line3: "AI says: Contact her first. Decision maker." }
                },
                {
                  num: "02", gradient: "linear-gradient(135deg, #7C3AED, #A78BFA)", icon: "⚡",
                  title: "AI Builds Your Complete Strategy", time: "Generated in 4 seconds",
                  desc: "For every lead, ZarvioAI generates a complete intelligence brief. Not just a score — a full game plan for closing the deal.",
                  items: ["Exact deal size prediction ($20K–$30K)", "Recommended first offer price", "Walk-away price — never undersell again", "Top 3 objections they will raise", "Word-for-word responses to each objection"],
                  preview: { icon: "⚡", line1: "Strategy for Anna Schmidt", line2: "Deal range: $20K–$30K · First offer: $25,000", line3: 'She will say: "Too expensive" → here\'s your response' }
                },
                {
                  num: "03", gradient: "linear-gradient(135deg, #059669, #34D399)", icon: "🏆",
                  title: "Enter the Deal Room and Close", time: "Avg. time to close: 2.3 days",
                  desc: "Armed with your complete AI strategy, open the Deal Room and execute. Every question they ask, every objection they raise — you're already prepared.",
                  items: ["Full deal intelligence on one screen", "Live deal health score (updates in real time)", "One-click outreach — email or LinkedIn", "AI reply suggestions for their responses", "Auto-generated follow-up after close"],
                  preview: { icon: "✅", line1: 'Anna replied: "This looks great. Start Monday?"', line2: "AI says: Strike now. Reply within 1 hour.", line3: "Big green button ready: Accept $25K Deal ✓" }
                }
              ].map((step, i) => (
                <div key={i} data-anim="fade-up" data-cursor-card style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: 48 }}>
                  <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                    <div style={{ fontSize: 80, fontWeight: 800, backgroundImage: step.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1, marginBottom: 12 }}>{step.num}</div>
                    <h3 style={{ fontSize: 28, fontWeight: 700, color: "white", marginBottom: 16 }}>{step.title}</h3>
                    <p style={{ color: "#9CA3AF", fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>{step.desc}</p>
                    <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                      {step.items.map((item, j) => (
                        <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "#D1D5DB" }}>
                          <Check style={{ width: 16, height: 16, color: "#34D399", marginTop: 2, flexShrink: 0 }} />{item}
                        </li>
                      ))}
                    </ul>
                    <span style={{ background: "rgba(5,150,105,0.15)", color: "#34D399", fontSize: 13, fontWeight: 600, padding: "4px 12px", borderRadius: 6 }}>{step.time}</span>
                  </div>
                  <div style={{ order: i % 2 === 0 ? 1 : 0, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 28 }}>
                    <div style={{ fontSize: 20, marginBottom: 12 }}>{step.preview.icon}</div>
                    <div style={{ color: "white", fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{step.preview.line1}</div>
                    <div style={{ color: "#9CA3AF", fontSize: 13, marginBottom: 8 }}>{step.preview.line2}</div>
                    <div style={{ color: "#D1D5DB", fontSize: 13, fontStyle: "italic" }}>{step.preview.line3}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FLYWHEEL ── */}
        <section id="section-flywheel" className="snap-section" style={{ background: "#0F0F17", padding: "100px 0", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "20%", left: "-200px", width: 600, height: 600, background: "rgba(37,99,235,0.06)", borderRadius: "50%", filter: "blur(80px)", animation: "rotateSphere 20s linear infinite" }} />
          <div style={{ position: "absolute", bottom: "10%", right: "-200px", width: 600, height: 600, background: "rgba(124,58,237,0.06)", borderRadius: "50%", filter: "blur(80px)", animation: "rotateSphere 20s linear infinite reverse" }} />
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", position: "relative" }}>
            <div data-anim="fade-up" style={{ textAlign: "center", marginBottom: 80 }}>
              <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>THE ZARVIOAI FLYWHEEL</div>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 800, marginBottom: 20 }}>
                The more you use it,<br /><span className="text-gradient">the more powerful it gets.</span>
              </h2>
              <p style={{ color: "#9CA3AF", fontSize: 18, maxWidth: 600, margin: "0 auto" }}>ZarvioAI isn't just a tool — it's a compounding system. Every action feeds the next. Every user makes the platform smarter for everyone.</p>
            </div>

            <div data-anim="fade-up-stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
              {[
                {
                  num: "01", icon: <Radio style={{ width: 28, height: 28, color: "#60A5FA" }} />, accent: "#2563EB",
                  title: "Find the Right People at the Right Time",
                  desc: "Lead Radar monitors buying signals 24/7. When a company raises funding or their CTO posts about a problem you solve — you know before anyone else.",
                  stats: [{ val: "10x", label: "faster than manual" }, { val: "3x", label: "more accurate" }, { val: "90%", label: "less wasted time" }]
                },
                {
                  num: "02", icon: <Sparkles style={{ width: 28, height: 28, color: "#A78BFA" }} />, accent: "#7C3AED",
                  title: "Close Every Deal You Should Win",
                  desc: "The AI Deal Room eliminates guessing. Before you contact anyone, you have their objections, the right price, and word-for-word responses to every pushback.",
                  stats: [{ val: "3x", label: "higher close rate" }, { val: "67%", label: "faster cycles" }, { val: "$0", label: "per AI suggestion" }]
                },
                {
                  num: "03", icon: <TrendingUp style={{ width: 28, height: 28, color: "#34D399" }} />, accent: "#059669",
                  title: "Make Money from Every Lead — Even Bad Ones",
                  desc: "You upload 100 leads. 60 are perfect for you. The other 40? Listed in the marketplace. Other ZarvioAI users buy them. You earn $50 per lead on average.",
                  stats: [{ val: "$50", label: "avg lead value" }, { val: "48hrs", label: "match time" }, { val: "$2K+", label: "monthly passive" }]
                },
                {
                  num: "04", icon: <Rocket style={{ width: 28, height: 28, color: "#FBBF24" }} />, accent: "#D97706",
                  title: "Build a Business That Runs Itself",
                  desc: "ZarvioAI learns from every interaction. The more you use it, the smarter it gets about your business. One operator. Full agency-level output.",
                  stats: [{ val: "1", label: "person = full team" }, { val: "80%", label: "gross margin" }, { val: "∞", label: "scale without hiring" }]
                }
              ].map((stage, i) => (
                <div key={i} data-cursor-card style={{ background: "rgba(255,255,255,0.02)", border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 20, padding: 32, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120, background: stage.accent, opacity: 0.06, borderRadius: "50%", transform: "translate(30%, -30%)" }} />
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                    <div style={{ width: 52, height: 52, background: `${stage.accent}18`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>{stage.icon}</div>
                    <span style={{ fontSize: 40, fontWeight: 800, color: stage.accent, opacity: 0.3, lineHeight: 1 }}>{stage.num}</span>
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "white", marginBottom: 12, lineHeight: 1.3 }}>{stage.title}</h3>
                  <p style={{ color: "#9CA3AF", fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>{stage.desc}</p>
                  <div style={{ display: "flex", gap: 16, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
                    {stage.stats.map((s, j) => (
                      <div key={j}><div style={{ color: "#34D399", fontWeight: 700, fontSize: 16 }}>{s.val}</div><div style={{ color: "#6B7280", fontSize: 11, lineHeight: 1.3 }}>{s.label}</div></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: 48, color: "#3B82F6", fontSize: 14 }}>
              <RefreshCw style={{ width: 20, height: 20, display: "inline", marginRight: 8 }} />
              Each stage feeds the next. The flywheel spins faster every day.
            </div>
          </div>
        </section>

        {/* ── COMPARISON TABLE ── */}
        <section id="section-comparison" style={{ background: "#0A0A0F", padding: "100px 0", borderTop: "1px solid #1E1E2E" }}>
          <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>
            <div data-anim="fade-up" style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ color: "#2563EB", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>HOW WE COMPARE</div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800 }}>ZarvioAI vs. the old way</h2>
            </div>
            <div style={{ borderRadius: 20, overflow: "hidden", border: "1px solid #1E1E2E" }}>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: "#111118", borderBottom: "1px solid #1E1E2E" }}>
                <div style={{ padding: "16px 24px", color: "#9CA3AF", fontSize: 13, fontWeight: 600 }}>Feature</div>
                <div style={{ padding: "16px 24px", color: "#EF4444", fontSize: 13, fontWeight: 600, borderLeft: "1px solid #1E1E2E" }}>Without ZarvioAI</div>
                <div style={{ padding: "16px 24px", background: "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.15))", color: "white", fontSize: 13, fontWeight: 600, borderLeft: "1px solid #1E1E2E" }}>With ZarvioAI ✓</div>
              </div>
              {[
                { feature: "Finding leads", without: "Manual research 4hrs/day", with: "Automated, instant" },
                { feature: "Knowing who to call first", without: "Guessing based on gut", with: "AI ranked by close probability" },
                { feature: "Deal size prediction", without: "Random number you make up", with: "AI calculated from company data" },
                { feature: "Handling objections", without: "Wing it and hope", with: "Pre-prepared word-for-word responses" },
                { feature: "Writing outreach", without: "1 hour per email", with: "AI personalised in 4 seconds" },
                { feature: "Live call support", without: "You're on your own", with: "Ghost Closer whispers suggestions" },
                { feature: "Wasted leads", without: "Deleted, worth $0", with: "Sold in marketplace, earn $50 each" },
                { feature: "Cost", without: "$30K+/month for full team", with: "From $0/month", highlightWith: true },
              ].map((row, i) => (
                <div key={i} data-anim="table-row" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)", borderTop: "1px solid #1E1E2E" }}>
                  <div style={{ padding: "14px 24px", color: "#D1D5DB", fontSize: 14 }}>{row.feature}</div>
                  <div style={{ padding: "14px 24px", borderLeft: "1px solid #1E1E2E", display: "flex", alignItems: "center", gap: 8 }}>
                    <X style={{ width: 14, height: 14, color: "#EF4444", flexShrink: 0 }} />
                    <span style={{ color: "#6B7280", fontSize: 13 }}>{row.without}</span>
                  </div>
                  <div style={{ padding: "14px 24px", borderLeft: "1px solid #1E1E2E", display: "flex", alignItems: "center", gap: 8 }}>
                    <Check style={{ width: 14, height: 14, color: "#34D399", flexShrink: 0 }} />
                    <span style={{ color: row.highlightWith ? "#34D399" : "#D1D5DB", fontSize: 13, fontWeight: row.highlightWith ? 700 : 400 }}>{row.with}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING ── */}
        <section id="section-pricing" className="snap-section" style={{ background: "#0F0F17", padding: "100px 0" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
            <div data-anim="fade-up" style={{ textAlign: "center", marginBottom: 48 }}>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, marginBottom: 16 }}>Simple, transparent pricing</h2>
              <div style={{ display: "inline-flex", background: "#111118", border: "1px solid #1E1E2E", borderRadius: 999, padding: 4, gap: 4 }}>
                {(["monthly", "annual"] as const).map(b => (
                  <button key={b} onClick={() => setBilling(b)} style={{ padding: "8px 20px", borderRadius: 999, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 500, background: billing === b ? "linear-gradient(135deg, #2563EB, #7C3AED)" : "transparent", color: billing === b ? "white" : "#9CA3AF", transition: "all 0.2s" }}>
                    {b === "monthly" ? "Monthly" : "Annually (save 20%)"}
                  </button>
                ))}
              </div>
            </div>

            <div data-anim="fade-up-stagger" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, alignItems: "start", maxWidth: 1100, margin: "0 auto" }}>
              {/* Free */}
              <div style={{ background: "#111118", border: "1px solid #1E1E2E", borderRadius: 24, padding: 32 }}>
                <h3 style={{ color: "#9CA3AF", fontSize: 18, fontWeight: 500, marginBottom: 8 }}>Free</h3>
                <div style={{ fontSize: 40, fontWeight: 700, color: "white", marginBottom: 6 }}>$0<span style={{ fontSize: 16, color: "#6B7280", fontWeight: 400 }}>/month</span></div>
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
              <div style={{ background: "#111118", border: "2px solid #2563EB", borderRadius: 24, padding: 32, position: "relative", transform: "scale(1.03)", boxShadow: "0 0 40px rgba(37,99,235,0.2)" }}>
                <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #2563EB, #7C3AED)", color: "white", fontSize: 12, fontWeight: 700, padding: "4px 16px", borderRadius: 999, whiteSpace: "nowrap" }}>MOST POPULAR</div>
                <h3 style={{ color: "#60A5FA", fontSize: 18, fontWeight: 500, marginBottom: 8 }}>Pro</h3>
                <div style={{ fontSize: 40, fontWeight: 700, color: "white", marginBottom: 4 }}>${proPrice}<span style={{ fontSize: 16, color: "#6B7280", fontWeight: 400 }}>/month</span></div>
                {billing === "annual" && <div style={{ color: "#9CA3AF", fontSize: 12, marginBottom: 4 }}>Billed annually</div>}
                <p style={{ color: "#9CA3AF", fontSize: 13, fontStyle: "italic", marginBottom: 24 }}>For founders serious about closing deals</p>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                  {["Unlimited leads — no caps ever", "Unlimited AI Deal Rooms", "Email sending via Resend", "Advanced analytics + insights", "Lead Marketplace access (sell & buy)", "AI onboarding personalisation", "Priority email support (4hr response)", "Early access to Ghost Closer beta", "Early access to Lead Radar beta"].map((f, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#E5E7EB" }}>
                      <CheckCircle2 style={{ width: 16, height: 16, color: "#2563EB", flexShrink: 0 }} />{f}
                    </li>
                  ))}
                </ul>
                <p style={{ color: "#34D399", fontSize: 12, marginBottom: 16 }}>Most popular for agencies and consultants</p>
                <Link href="/auth"><Button variant="gradient" className="w-full" style={{ borderRadius: 999, height: 48, fontSize: 16 }}>Start Pro Trial</Button></Link>
              </div>

              {/* Agency */}
              <div style={{ background: "#111118", border: "1px solid #1E1E2E", borderRadius: 24, padding: 32 }}>
                <h3 style={{ color: "#9CA3AF", fontSize: 18, fontWeight: 500, marginBottom: 8 }}>Agency</h3>
                <div style={{ fontSize: 40, fontWeight: 700, color: "white", marginBottom: 6 }}>${agencyPrice}<span style={{ fontSize: 16, color: "#6B7280", fontWeight: 400 }}>/month</span></div>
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
            <div style={{ maxWidth: 760, margin: "80px auto 0" }}>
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
                <h2 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 700, marginBottom: 20 }}>Your AI revenue team <span className="text-gradient">is waiting.</span></h2>
                <p style={{ color: "rgba(219,234,254,0.8)", fontSize: 18, marginBottom: 40, maxWidth: 600, margin: "0 auto 40px" }}>Join thousands of founders replacing expensive sales teams with AI.</p>
                <Link href="/auth">
                  <Button style={{ background: "white", color: "#1E3A8A", fontSize: 18, height: 56, padding: "0 40px", borderRadius: 999, fontWeight: 600 }}>
                    Start for Free <ChevronRight style={{ width: 20, height: 20, marginLeft: 8 }} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ background: "#0A0A0F", borderTop: "1px solid #1E1E2E", padding: "80px 24px 40px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 64 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #2563EB, #7C3AED)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontWeight: 800, fontSize: 18, lineHeight: 1 }}>Z</span>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>ZarvioAI</span>
                </div>
                <p style={{ color: "#6B7280", fontSize: 14, lineHeight: 1.7, marginBottom: 24, maxWidth: 260 }}>ZarvioAI is the AI revenue team for every business on earth.</p>
                <div style={{ display: "flex", gap: 12 }}>
                  {[<Twitter style={{ width: 16, height: 16 }} />, <Linkedin style={{ width: 16, height: 16 }} />, <Github style={{ width: 16, height: 16 }} />].map((icon, i) => (
                    <button key={i} style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid #1E1E2E", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7280", transition: "all 0.2s" }}>{icon}</button>
                  ))}
                </div>
              </div>
              {[
                { title: "Product", links: ["Features", "Pricing", "Roadmap", "Changelog"] },
                { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
                { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Security"] },
              ].map((col, i) => (
                <div key={i}>
                  <h4 style={{ fontWeight: 600, marginBottom: 20, color: "white" }}>{col.title}</h4>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                    {col.links.map((link, j) => (
                      <li key={j}><a href="#" style={{ color: "#6B7280", fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}>{link}</a></li>
                    ))}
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
    </div>
  );
}
