import { useState, useRef, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLeads, useImportCSV, useGenerateOutreach, useChatZarvio, type Lead, type ChatMessage } from "@/hooks/use-api";
import { Search, Upload, ArrowUp, Check, AlertTriangle, X } from "lucide-react";

const C = {
  bg: "#0A0A0F",
  surface: "#111118",
  surface2: "#1A1A27",
  border: "#1E1E2E",
  border2: "#2A2A3E",
  text: "#F9FAFB",
  muted: "#9CA3AF",
  dim: "#6B7280",
  blue: "#2563EB",
  blueLight: "#60A5FA",
  purple: "#7C3AED",
  purpleLight: "#A78BFA",
  green: "#10B981",
  greenLight: "#34D399",
  orange: "#F59E0B",
  red: "#EF4444",
};

function Skeleton({ w, h, r = 6 }: { w: string | number; h: number; r?: number }) {
  return <div style={{ width: w, height: h, borderRadius: r, background: `linear-gradient(90deg, ${C.surface2} 25%, ${C.border2} 50%, ${C.surface2} 75%)`, backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />;
}

function ZarvioAvatar({ size = 20 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ color: "white", fontWeight: 700, fontSize: size * 0.5, lineHeight: 1 }}>Z</span>
    </div>
  );
}

function getInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

function getAvatarGrad(name: string) {
  const gradients = [
    `linear-gradient(135deg,${C.blue},${C.purple})`,
    `linear-gradient(135deg,#0EA5E9,${C.blue})`,
    `linear-gradient(135deg,${C.purple},#EC4899)`,
    `linear-gradient(135deg,${C.green},#0EA5E9)`,
    `linear-gradient(135deg,${C.orange},${C.red})`,
  ];
  let hash = 0;
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) & 0xffff;
  return gradients[hash % gradients.length];
}

function ScorePill({ score }: { score: number }) {
  const bg = score >= 70 ? `rgba(16,185,129,0.15)` : score >= 40 ? `rgba(245,158,11,0.15)` : `rgba(239,68,68,0.15)`;
  const color = score >= 70 ? C.greenLight : score >= 40 ? C.orange : C.red;
  return <span style={{ background: bg, color, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 6 }}>{score}</span>;
}

const SEARCH_PLACEHOLDERS = [
  "Find 10 CTOs at SaaS companies in London...",
  "Find funded startups in Berlin hiring sales...",
  "Find fintech founders in NYC Series A...",
  "Find IT directors at 50–500 person companies...",
];
const EXAMPLE_PILLS = ["CTOs London", "Funded Berlin", "Fintech NYC", "IT directors EU"];

function ReasonSection({ items }: { items: Array<{ ok: boolean; label: string; detail: string }> }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: C.dim, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Why this lead</div>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: item.ok ? `rgba(16,185,129,0.15)` : `rgba(245,158,11,0.15)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
            {item.ok
              ? <Check style={{ width: 10, height: 10, color: C.greenLight }} />
              : <AlertTriangle style={{ width: 9, height: 9, color: C.orange }} />
            }
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{item.label}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{item.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StepSection({ steps }: { steps: Array<{ title: string; detail: string }> }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: C.dim, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>How to approach</div>
      {steps.map((step, i) => (
        <div key={i} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: `linear-gradient(135deg,${C.blue},${C.purple})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
            <span style={{ color: "white", fontSize: 10, fontWeight: 700 }}>{i + 1}</span>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{step.title}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{step.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ActionChip({ label, onClick }: { label: string; onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onClick={onClick}
      style={{ background: hov ? C.surface2 : C.surface, border: `1px solid ${hov ? C.border2 : C.border}`, borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 500, color: C.text, cursor: "pointer", textAlign: "center", transition: "all 0.15s" }}>
      {label}
    </button>
  );
}

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, background: C.surface, color: C.text, padding: "10px 16px", borderRadius: 10, fontSize: 13, zIndex: 9999, display: "flex", gap: 10, alignItems: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.6)", border: `1px solid ${C.border2}` }}>
      {msg}
      <button onClick={onClose} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer" }}><X style={{ width: 14, height: 14 }} /></button>
    </div>
  );
}

export default function LeadExplorer() {
  const { data: allLeads = [], isLoading } = useLeads();
  const { mutate: importCsv, isPending: isImporting } = useImportCSV();
  const { mutate: generateOutreach } = useGenerateOutreach();
  const { mutate: sendChat, isPending: chatPending } = useChatZarvio();

  const [filter, setFilter] = useState<"all" | "hot" | "mid">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [outreachEmail, setOutreachEmail] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (allLeads.length && !selectedId) setSelectedId(allLeads[0].id);
  }, [allLeads]);

  useEffect(() => {
    const t = setInterval(() => setPlaceholderIdx(i => (i + 1) % SEARCH_PLACEHOLDERS.length), 3000);
    return () => clearInterval(t);
  }, []);

  const filteredLeads = allLeads.filter(l =>
    filter === "hot" ? l.score >= 70 : filter === "mid" ? l.score >= 40 && l.score < 70 : true
  );

  const selectedLead = allLeads.find(l => l.id === selectedId) ?? null;

  function getReasons(lead: Lead) {
    return [
      { ok: /ceo|coo|cto|vp|chief|head|director|founder/i.test(lead.title), label: "Decision maker", detail: `${lead.title} — likely signs contracts over $10K` },
      { ok: !!lead.funding, label: lead.funding ? `Funding: ${lead.funding}` : "No public funding detected", detail: lead.funding ? "Fresh capital means active budget for tools" : "Bootstrapped — budget may be tighter" },
      { ok: lead.score > 70, label: lead.score > 70 ? "High buying intent" : "Moderate buying intent", detail: `AI scored ${lead.score}/100 based on role, company size, and signals` },
      { ok: !lead.email_sent, label: lead.email_sent ? "Already contacted" : "Not yet contacted", detail: lead.email_sent ? "Follow-up is the next step" : "First outreach opportunity still open" },
    ];
  }

  function getSteps(lead: Lead) {
    return [
      { title: "Opening hook", detail: `Reference ${lead.company}'s ${lead.funding ? "recent funding" : "growth"} and how ZarvioAI helps ${lead.industry} teams close faster` },
      { title: "Address the core pain", detail: `Most ${lead.title}s waste 4h/day on manual outreach — show the time savings immediately` },
      { title: "Ask type", detail: "Request a 15-min discovery call — keep it frictionless, no long demos upfront" },
      { title: "Deal range", detail: `First offer: $${(lead.first_offer / 1000).toFixed(0)}K · Walk-away: $${Math.round(lead.first_offer * 0.75 / 1000)}K · Health: ${lead.health_score}%` },
    ];
  }

  function getSuggestion(lead: Lead | null) {
    if (!lead) return null;
    if (lead.last_contact_days === 0) return "Opened email today — strike now. Want me to write the follow-up?";
    if (!lead.email_sent) return "Not contacted yet. Want me to write the opening message?";
    if ((lead.last_contact_days ?? 0) >= 5) return "Score may be dropping. Want me to re-analyse and write a re-engagement?";
    return null;
  }

  function handleChat(msg?: string) {
    const text = msg ?? chatInput.trim();
    if (!text || !selectedLead) return;
    setChatInput("");
    setMessages(prev => [...prev, { role: "user", content: text, timestamp: new Date() }]);
    sendChat(
      { message: text, page: "lead_explorer", context: { lead_name: selectedLead.name, company: selectedLead.company, score: selectedLead.score, total_leads: allLeads.length, hot_leads: allLeads.filter(l => l.score >= 70).length } } as any,
      { onSuccess: (data) => setMessages(prev => [...prev, { role: "zarvio", content: data.reply, timestamp: new Date() }]) }
    );
  }

  function handleEmailChip() {
    if (!selectedLead) return;
    generateOutreach(selectedLead.id, {
      onSuccess: (data) => { setOutreachEmail(data.message); setToast("Email draft ready!"); }
    });
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    importCsv(file, { onSuccess: (data) => setToast(`${data.count} leads imported and scored`) });
  }

  const suggestion = getSuggestion(selectedLead);
  const chatPills = selectedLead
    ? [`Why contact ${selectedLead.name.split(" ")[0]}?`, "Write opening email", "What's their budget?", "Find similar leads"]
    : [];

  const sourceMeta: Record<string, { bg: string; color: string }> = {
    "AI Found":    { bg: "rgba(124,58,237,0.15)",  color: C.purpleLight },
    "CSV Import":  { bg: "rgba(14,165,233,0.15)",  color: "#38BDF8" },
    "HubSpot":     { bg: "rgba(245,158,11,0.15)",  color: C.orange },
  };

  return (
    <DashboardLayout>
      <style>{`
        @keyframes shimmer { to { background-position: -200% 0; } }
        @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.4} }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2A2A3E; border-radius: 4px; }
      `}</style>

      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}

      <div style={{ display: "flex", height: "calc(100vh - 80px)", gap: 0, background: C.bg, margin: "-24px", fontFamily: "-apple-system, system-ui, sans-serif" }}>

        {/* ══ LEFT SIDEBAR ══ */}
        <div style={{ width: 255, background: C.surface, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "14px 12px 10px" }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Leads</span>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {([["all", `All ${allLeads.length}`], ["hot", "🔥 Hot"], ["mid", "Mid"]] as const).map(([val, label]) => (
                <button key={val} onClick={() => setFilter(val)}
                  style={{ fontSize: 11, fontWeight: val === filter ? 600 : 400, padding: "3px 8px", borderRadius: 6, border: "none", cursor: "pointer", background: val === filter ? C.blue : C.surface2, color: val === filter ? "white" : C.muted, transition: "all 0.15s" }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "0 4px" }}>
            {isLoading
              ? [1,2,3,4].map(i => (
                  <div key={i} style={{ padding: "8px 10px", margin: "1px 0" }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <Skeleton w={32} h={32} r={999} />
                      <div style={{ flex: 1 }}><Skeleton w="70%" h={12} /><div style={{ height: 4 }} /><Skeleton w="50%" h={10} /></div>
                    </div>
                  </div>
                ))
              : filteredLeads.length === 0
                ? (
                  <div style={{ padding: 20, textAlign: "center" }}>
                    <ZarvioAvatar size={32} />
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginTop: 8 }}>No leads yet</div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>Search above or import a CSV to get started</div>
                  </div>
                )
                : filteredLeads.map(lead => {
                    const isActive = lead.id === selectedId;
                    const src = sourceMeta[lead.source] ?? { bg: C.surface2, color: C.muted };
                    return (
                      <div key={lead.id} onClick={() => setSelectedId(lead.id)}
                        style={{ padding: "8px 10px", borderRadius: 8, margin: "1px 4px", cursor: "pointer", background: isActive ? `rgba(37,99,235,0.1)` : "transparent", border: isActive ? `1px solid rgba(37,99,235,0.3)` : "1px solid transparent", transition: "all 0.15s" }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                          <div style={{ width: 32, height: 32, borderRadius: "50%", background: getAvatarGrad(lead.name), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>{getInitials(lead.name)}</span>
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                              <span style={{ fontSize: 12, fontWeight: 500, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 110 }}>{lead.name}</span>
                              <ScorePill score={lead.score} />
                            </div>
                            <div style={{ fontSize: 10, color: C.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lead.title} · {lead.company}</div>
                            <div style={{ height: 3, borderRadius: 999, background: C.border2, marginTop: 4, marginBottom: 4 }}>
                              <div style={{ height: "100%", width: `${lead.score}%`, borderRadius: 999, background: lead.score >= 70 ? C.green : lead.score >= 40 ? C.orange : C.red }} />
                            </div>
                            <span style={{ background: src.bg, color: src.color, fontSize: 9, fontWeight: 600, padding: "1px 5px", borderRadius: 4 }}>{lead.source}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
            }
          </div>

          <div style={{ padding: "10px 12px", borderTop: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.green, animation: "pulse-dot 1.8s ease-in-out infinite" }} />
            <span style={{ fontSize: 11, color: C.muted }}>Zarvio active · watching</span>
          </div>
        </div>

        {/* ══ MAIN PANEL ══ */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflowY: "auto", minWidth: 0, background: C.bg }}>
          <div style={{ flex: 1, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>

            {/* SEARCH BAR */}
            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 14px" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                <Search style={{ width: 16, height: 16, color: C.dim, flexShrink: 0 }} />
                <input value={searchInput} onChange={e => setSearchInput(e.target.value)} placeholder={SEARCH_PLACEHOLDERS[placeholderIdx]}
                  style={{ flex: 1, border: "none", outline: "none", fontSize: 13, color: C.text, background: "transparent" }} />
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                {EXAMPLE_PILLS.map((p, i) => (
                  <button key={i} onClick={() => setSearchInput(p)} style={{ background: C.surface2, border: `1px solid ${C.border2}`, borderRadius: 6, padding: "4px 8px", fontSize: 11, color: C.muted, cursor: "pointer" }}>{p}</button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input ref={fileInputRef} type="file" accept=".csv" style={{ display: "none" }} onChange={handleImport} />
                <button onClick={() => fileInputRef.current?.click()}
                  style={{ background: C.surface2, border: `1px solid ${C.border2}`, borderRadius: 7, padding: "6px 12px", fontSize: 12, color: C.muted, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                  <Upload style={{ width: 13, height: 13 }} />{isImporting ? "Importing…" : "Import CSV"}
                </button>
                <div style={{ flex: 1 }} />
                <button style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`, color: "white", border: "none", borderRadius: 7, padding: "6px 18px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Search</button>
              </div>
            </div>

            {/* EMPTY STATE */}
            {!selectedLead && !isLoading && (
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
                <ZarvioAvatar size={40} />
                <div style={{ fontSize: 14, color: C.muted }}>Select a lead to see details</div>
              </div>
            )}

            {/* LOADING SKELETON */}
            {isLoading && (
              <div style={{ background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: 20 }}>
                <Skeleton w="40%" h={20} /><div style={{ height: 8 }} /><Skeleton w="60%" h={14} />
              </div>
            )}

            {/* LEAD DETAIL */}
            {selectedLead && !isLoading && (
              <>
                {/* Header */}
                <div style={{ background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: "16px 20px", display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: getAvatarGrad(selectedLead.name), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "white", fontSize: 17, fontWeight: 700 }}>{getInitials(selectedLead.name)}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 19, fontWeight: 600, color: C.text, letterSpacing: "-0.3px" }}>{selectedLead.name}</div>
                    <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{selectedLead.title} · {selectedLead.company} · {selectedLead.location}</div>
                    {selectedLead.last_contact_days === 0 && (
                      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 5 }}>
                        <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.green }} />
                        <span style={{ fontSize: 11, color: C.greenLight }}>Opened your email 3× today · Last seen 12min ago</span>
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ display: "flex", gap: 6, justifyContent: "flex-end", marginBottom: 6 }}>
                      <ScorePill score={selectedLead.score} />
                      {selectedLead.funding && (
                        <span style={{ background: `rgba(124,58,237,0.15)`, color: C.purpleLight, fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 6 }}>{selectedLead.funding}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 10, color: C.muted, marginBottom: 4 }}>Close confidence</div>
                    <div style={{ width: 120, height: 4, borderRadius: 999, background: C.border2 }}>
                      <div style={{ height: "100%", width: `${selectedLead.health_score}%`, borderRadius: 999, background: `linear-gradient(90deg, ${C.blue}, ${C.purple})` }} />
                    </div>
                    <div style={{ fontSize: 10, color: C.blueLight, marginTop: 3 }}>{selectedLead.health_score}% confidence</div>
                  </div>
                </div>

                {/* Reasoning card */}
                <div style={{ background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: "16px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                    <ZarvioAvatar size={20} />
                    <span style={{ fontSize: 12, fontWeight: 500, color: C.text }}>Zarvio</span>
                    <span style={{ fontSize: 11, color: C.muted }}>· analysed this lead</span>
                  </div>
                  <ReasonSection items={getReasons(selectedLead)} />
                  <StepSection steps={getSteps(selectedLead)} />
                  <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {["Write the opening email", "Open Deal Room", "Find similar leads", "What's their objection?"].map((pill, i) => (
                      <button key={i} onClick={() => handleChat(pill)} style={{ background: C.surface2, border: `1px solid ${C.border2}`, borderRadius: 6, padding: "4px 10px", fontSize: 11, color: C.muted, cursor: "pointer" }}>{pill}</button>
                    ))}
                  </div>
                </div>

                {/* Action chips */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
                  <ActionChip label="🤝 Deal Room" onClick={() => handleChat("Open Deal Room for this lead")} />
                  <ActionChip label="✉ Email" onClick={handleEmailChip} />
                  <ActionChip label="📢 Campaign" onClick={() => handleChat("Add this lead to a campaign")} />
                  <ActionChip label="⚡ Enrich" onClick={() => handleChat("Enrich this lead")} />
                </div>

                {/* Email preview */}
                {outreachEmail && (
                  <div style={{ background: `rgba(37,99,235,0.08)`, border: `1px solid rgba(37,99,235,0.2)`, borderRadius: 10, padding: "12px 16px" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: C.blueLight, marginBottom: 8 }}>📧 Draft email for {selectedLead.name}</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, margin: "0 0 10px" }}>{outreachEmail}</p>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button style={{ background: C.blue, color: "white", border: "none", borderRadius: 7, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Send it</button>
                      <button onClick={() => setOutreachEmail(null)} style={{ background: "transparent", color: C.muted, border: `1px solid ${C.border}`, borderRadius: 7, padding: "6px 14px", fontSize: 12, cursor: "pointer" }}>Discard</button>
                    </div>
                  </div>
                )}

                {/* Chat history */}
                {messages.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {messages.map((msg, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                        {msg.role === "zarvio" && <ZarvioAvatar size={24} />}
                        <div style={{ background: msg.role === "user" ? `rgba(37,99,235,0.12)` : C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "8px 12px", fontSize: 13, color: C.text, maxWidth: "85%", lineHeight: 1.6, marginLeft: msg.role === "user" ? "auto" : 0 }}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                    {chatPending && (
                      <div style={{ display: "flex", gap: 8 }}>
                        <ZarvioAvatar size={24} />
                        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px" }}>
                          <Skeleton w={100} h={12} />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* ══ BOTTOM INPUT BAR ══ */}
          <div style={{ borderTop: `1px solid ${C.border}`, padding: "12px 20px", background: C.surface, flexShrink: 0 }}>
            {suggestion && selectedLead && (
              <div style={{ background: `rgba(37,99,235,0.08)`, border: `1px solid rgba(37,99,235,0.2)`, borderRadius: 10, padding: "9px 14px", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div style={{ fontSize: 11, color: C.blueLight, lineHeight: 1.5 }}>{suggestion}</div>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  <button onClick={() => handleChat(suggestion.split(".")[0])} style={{ background: C.blue, color: "white", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Yes</button>
                  <button style={{ background: "transparent", color: C.muted, border: `1px solid ${C.border}`, borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer" }}>Later</button>
                </div>
              </div>
            )}
            {chatPills.length > 0 && (
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
                {chatPills.map((p, i) => (
                  <button key={i} onClick={() => handleChat(p)} style={{ background: C.surface2, border: `1px solid ${C.border2}`, borderRadius: 6, padding: "3px 8px", fontSize: 11, color: C.muted, cursor: "pointer" }}>{p}</button>
                ))}
              </div>
            )}
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleChat()}
                placeholder={selectedLead ? `Ask Zarvio about ${selectedLead.name.split(" ")[0]}, or type a command...` : "Ask Zarvio anything..."}
                style={{ flex: 1, border: `1.5px solid ${C.border2}`, borderRadius: 12, padding: "9px 14px", fontSize: 13, color: C.text, outline: "none", background: C.bg }} />
              <button onClick={() => handleChat()} disabled={chatPending || !chatInput.trim()}
                style={{ width: 32, height: 32, background: "white", borderRadius: 8, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: chatInput.trim() ? "pointer" : "default", opacity: chatInput.trim() ? 1 : 0.4 }}>
                <ArrowUp style={{ width: 16, height: 16, color: "#111827" }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
