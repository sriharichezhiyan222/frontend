import { useState, useRef, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLeads, useImportCSV, useGenerateOutreach, useChatZarvio, type Lead, type ChatMessage } from "@/hooks/use-api";
import { Search, Upload, ArrowUp, Check, AlertTriangle, X } from "lucide-react";

/* ── Skeleton shimmer ── */
function Skeleton({ w, h, r = 6 }: { w: string | number; h: number; r?: number }) {
  return <div style={{ width: w, height: h, borderRadius: r, background: "linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />;
}

/* ── Zarvio avatar ── */
function ZarvioAvatar({ size = 20 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: "linear-gradient(135deg, #2563EB, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ color: "white", fontWeight: 700, fontSize: size * 0.5, lineHeight: 1 }}>Z</span>
    </div>
  );
}

function getInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

function getAvatarGrad(name: string) {
  const colors = [
    "linear-gradient(135deg,#2563EB,#7C3AED)",
    "linear-gradient(135deg,#0EA5E9,#2563EB)",
    "linear-gradient(135deg,#7C3AED,#EC4899)",
    "linear-gradient(135deg,#059669,#0EA5E9)",
    "linear-gradient(135deg,#F59E0B,#EF4444)",
  ];
  let hash = 0;
  for (let c of name) hash = (hash * 31 + c.charCodeAt(0)) & 0xffff;
  return colors[hash % colors.length];
}

function ScorePill({ score }: { score: number }) {
  const bg = score >= 70 ? "#D1FAE5" : score >= 40 ? "#FEF3C7" : "#FEE2E2";
  const color = score >= 70 ? "#065F46" : score >= 40 ? "#92400E" : "#991B1B";
  return <span style={{ background: bg, color, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 6 }}>{score}</span>;
}

const SEARCH_PLACEHOLDERS = [
  "Find 10 CTOs at SaaS companies in London...",
  "Find funded startups in Berlin hiring sales...",
  "Find fintech founders in NYC Series A...",
  "Find IT directors at 50–500 person companies...",
];

const EXAMPLE_PILLS = ["CTOs London", "Funded Berlin", "Fintech NYC", "IT directors EU"];

/* ── Reasoning section ── */
function ReasonSection({ title, items }: { title: string; items: Array<{ ok: boolean; label: string; detail: string }> }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0", borderBottom: "1px solid #F9FAFB" }}>
            <div style={{ width: 18, height: 18, borderRadius: "50%", background: item.ok ? "#D1FAE5" : "#FEF3C7", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
              {item.ok
                ? <Check style={{ width: 10, height: 10, color: "#065F46" }} />
                : <AlertTriangle style={{ width: 9, height: 9, color: "#D97706" }} />
              }
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{item.label}</div>
              <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{item.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Step section ── */
function StepSection({ steps }: { steps: Array<{ title: string; detail: string }> }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>How to approach</div>
      {steps.map((step, i) => (
        <div key={i} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: "1px solid #F9FAFB" }}>
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "linear-gradient(135deg,#2563EB,#7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
            <span style={{ color: "white", fontSize: 10, fontWeight: 700 }}>{i + 1}</span>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{step.title}</div>
            <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{step.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Action chip ── */
function ActionChip({ label, onClick }: { label: string; onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{ background: hov ? "#F0F7FF" : "white", border: `1px solid ${hov ? "#BFDBFE" : "#E5E7EB"}`, borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 500, color: "#111827", cursor: "pointer", textAlign: "center", transition: "all 0.15s" }}
    >
      {label}
    </button>
  );
}

/* ── Toast ── */
function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, background: "#111827", color: "white", padding: "10px 16px", borderRadius: 10, fontSize: 13, zIndex: 9999, display: "flex", gap: 10, alignItems: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
      {msg}
      <button onClick={onClose} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}><X style={{ width: 14, height: 14 }} /></button>
    </div>
  );
}

export default function LeadExplorer() {
  const { data: allLeads = [], isLoading } = useLeads();
  const { mutate: importCsv, isPending: isImporting } = useImportCSV();
  const { mutate: generateOutreach, isPending: outreachPending } = useGenerateOutreach();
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

  /* Auto-select first lead */
  useEffect(() => {
    if (allLeads.length && !selectedId) setSelectedId(allLeads[0].id);
  }, [allLeads]);

  /* Rotate search placeholder */
  useEffect(() => {
    const t = setInterval(() => setPlaceholderIdx(i => (i + 1) % SEARCH_PLACEHOLDERS.length), 3000);
    return () => clearInterval(t);
  }, []);

  /* Filtered leads */
  const filteredLeads = allLeads.filter(l =>
    filter === "hot" ? l.score >= 70 : filter === "mid" ? l.score >= 40 && l.score < 70 : true
  );

  const selectedLead = allLeads.find(l => l.id === selectedId) ?? null;

  /* Generate reasoning from lead data */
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
      { title: "Address the core pain", detail: "Most ${lead.title}s waste 4h/day on manual outreach — show the time savings immediately" },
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
    const userMsg: ChatMessage = { role: "user", content: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    sendChat(
      { message: text, page: "lead_explorer", lead_id: selectedLead.id, context: { lead_name: selectedLead.name, company: selectedLead.company, score: selectedLead.score, total_leads: allLeads.length, hot_leads: allLeads.filter(l => l.score >= 70).length } } as any,
      { onSuccess: (data) => setMessages(prev => [...prev, { role: "zarvio", content: data.reply, timestamp: new Date() }]) }
    );
  }

  function handleEmailChip() {
    if (!selectedLead) return;
    generateOutreach(selectedLead.id, {
      onSuccess: (data) => {
        setOutreachEmail(data.message);
        setToast("Email draft ready!");
      }
    });
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    importCsv(file, {
      onSuccess: (data) => setToast(`${data.count} leads imported and scored`)
    });
  }

  const suggestion = getSuggestion(selectedLead);
  const chatPills = selectedLead
    ? [`Why contact ${selectedLead.name.split(" ")[0]}?`, "Write opening email", "What's their budget?", "Find similar leads"]
    : [];

  return (
    <DashboardLayout>
      <style>{`
        @keyframes shimmer { to { background-position: -200% 0; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.4} }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 4px; }
      `}</style>

      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}

      <div style={{ display: "flex", height: "calc(100vh - 80px)", gap: 0, background: "#FAFAFA", margin: "-24px", fontFamily: "-apple-system, system-ui, sans-serif" }}>

        {/* ══ LEFT SIDEBAR — LEAD LIST ══ */}
        <div style={{ width: 255, background: "white", borderRight: "1px solid #E5E7EB", display: "flex", flexDirection: "column", flexShrink: 0 }}>
          {/* Header */}
          <div style={{ padding: "14px 12px 10px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Leads</span>
            </div>
            {/* Filter pills */}
            <div style={{ display: "flex", gap: 4 }}>
              {([["all", `All ${allLeads.length}`], ["hot", "🔥 Hot"], ["mid", "Mid"]] as const).map(([val, label]) => (
                <button key={val} onClick={() => setFilter(val)}
                  style={{ fontSize: 11, fontWeight: val === filter ? 600 : 400, padding: "3px 8px", borderRadius: 6, border: "none", cursor: "pointer", background: val === filter ? "#111827" : "#F3F4F6", color: val === filter ? "white" : "#6B7280", transition: "all 0.15s" }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Lead rows */}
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
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginTop: 8 }}>No leads yet</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 4 }}>Search above to find prospects or import a CSV to get started</div>
                  </div>
                )
                : filteredLeads.map(lead => {
                    const isActive = lead.id === selectedId;
                    const pct = lead.score;
                    const source = lead.source;
                    const sourceBg = source === "AI Found" ? "#EDE9FE" : source === "CSV Import" ? "#E0F2FE" : "#FEF3C7";
                    const sourceColor = source === "AI Found" ? "#5B21B6" : source === "CSV Import" ? "#0369A1" : "#92400E";
                    return (
                      <div
                        key={lead.id}
                        onClick={() => setSelectedId(lead.id)}
                        style={{ padding: "8px 10px", borderRadius: 8, margin: "1px 4px", cursor: "pointer", background: isActive ? "#F0F7FF" : "transparent", border: isActive ? "1px solid #DBEAFE" : "1px solid transparent", transition: "all 0.15s" }}
                      >
                        <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                          <div style={{ width: 32, height: 32, borderRadius: "50%", background: getAvatarGrad(lead.name), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>{getInitials(lead.name)}</span>
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                              <span style={{ fontSize: 12, fontWeight: 500, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 110 }}>{lead.name}</span>
                              <ScorePill score={lead.score} />
                            </div>
                            <div style={{ fontSize: 10, color: "#9CA3AF", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lead.title} · {lead.company}</div>
                            {/* Confidence bar */}
                            <div style={{ height: 3, borderRadius: 999, background: "#F3F4F6", marginTop: 4, marginBottom: 4 }}>
                              <div style={{ height: "100%", width: `${pct}%`, borderRadius: 999, background: pct >= 70 ? "#10B981" : pct >= 40 ? "#F59E0B" : "#EF4444" }} />
                            </div>
                            <span style={{ background: sourceBg, color: sourceColor, fontSize: 9, fontWeight: 600, padding: "1px 5px", borderRadius: 4 }}>{source}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
            }
          </div>

          {/* Footer */}
          <div style={{ padding: "10px 12px", borderTop: "1px solid #F3F4F6", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#10B981", animation: "pulse-dot 1.8s ease-in-out infinite" }} />
            <span style={{ fontSize: 11, color: "#6B7280" }}>Zarvio active · watching</span>
          </div>
        </div>

        {/* ══ MAIN PANEL ══ */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflowY: "auto", minWidth: 0 }}>
          <div style={{ flex: 1, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>

            {/* ── SEARCH BAR ── */}
            <div style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 12, padding: "12px 14px" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                <Search style={{ width: 16, height: 16, color: "#9CA3AF", flexShrink: 0 }} />
                <input
                  value={searchInput}
                  onChange={e => setSearchInput(e.target.value)}
                  placeholder={SEARCH_PLACEHOLDERS[placeholderIdx]}
                  style={{ flex: 1, border: "none", outline: "none", fontSize: 13, color: "#111827", background: "transparent" }}
                />
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                {EXAMPLE_PILLS.map((p, i) => (
                  <button key={i} onClick={() => setSearchInput(p)} style={{ background: "#F3F4F6", border: "none", borderRadius: 6, padding: "4px 8px", fontSize: 11, color: "#374151", cursor: "pointer" }}>{p}</button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input ref={fileInputRef} type="file" accept=".csv" style={{ display: "none" }} onChange={handleImport} />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 7, padding: "6px 12px", fontSize: 12, color: "#374151", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}
                >
                  <Upload style={{ width: 13, height: 13 }} />{isImporting ? "Importing…" : "Import CSV"}
                </button>
                <div style={{ flex: 1 }} />
                <button style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", color: "white", border: "none", borderRadius: 7, padding: "6px 18px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                  Search
                </button>
              </div>
            </div>

            {/* ── LEAD DETAIL ── */}
            {!selectedLead && !isLoading && (
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
                <ZarvioAvatar size={40} />
                <div style={{ fontSize: 14, color: "#9CA3AF" }}>Select a lead to see details</div>
              </div>
            )}

            {isLoading && (
              <div style={{ background: "white", borderRadius: 12, border: "1px solid #E5E7EB", padding: 20 }}>
                <Skeleton w="40%" h={20} /><div style={{ height: 8 }} /><Skeleton w="60%" h={14} />
              </div>
            )}

            {selectedLead && !isLoading && (
              <>
                {/* Top section */}
                <div style={{ background: "white", borderRadius: 12, border: "1px solid #E5E7EB", padding: "16px 20px", display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: getAvatarGrad(selectedLead.name), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "white", fontSize: 17, fontWeight: 700 }}>{getInitials(selectedLead.name)}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 19, fontWeight: 600, color: "#111827", letterSpacing: "-0.3px" }}>{selectedLead.name}</div>
                    <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{selectedLead.title} · {selectedLead.company} · {selectedLead.location}</div>
                    {selectedLead.last_contact_days === 0 && (
                      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 5 }}>
                        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#10B981" }} />
                        <span style={{ fontSize: 11, color: "#059669" }}>Opened your email 3× today · Last seen 12min ago</span>
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ display: "flex", gap: 6, justifyContent: "flex-end", marginBottom: 6 }}>
                      <ScorePill score={selectedLead.score} />
                      {selectedLead.funding && (
                        <span style={{ background: "#EDE9FE", color: "#5B21B6", fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 6 }}>{selectedLead.funding}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 4 }}>Close confidence</div>
                    <div style={{ width: 120, height: 4, borderRadius: 999, background: "#F3F4F6" }}>
                      <div style={{ height: "100%", width: `${selectedLead.health_score}%`, borderRadius: 999, background: "linear-gradient(90deg, #2563EB, #7C3AED)" }} />
                    </div>
                    <div style={{ fontSize: 10, color: "#2563EB", marginTop: 3 }}>{selectedLead.health_score}% confidence</div>
                  </div>
                </div>

                {/* Reasoning card */}
                <div style={{ background: "white", borderRadius: 12, border: "1px solid #E5E7EB", padding: "16px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                    <ZarvioAvatar size={20} />
                    <span style={{ fontSize: 12, fontWeight: 500, color: "#111827" }}>Zarvio</span>
                    <span style={{ fontSize: 11, color: "#9CA3AF" }}>· analysed this lead</span>
                  </div>
                  <ReasonSection title="Why this lead" items={getReasons(selectedLead)} />
                  <StepSection steps={getSteps(selectedLead)} />

                  {/* Suggested follow-ups */}
                  <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {["Write the opening email", "Open Deal Room", "Find similar leads", "What's their objection?"].map((pill, i) => (
                      <button key={i} onClick={() => handleChat(pill)} style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 6, padding: "4px 10px", fontSize: 11, color: "#374151", cursor: "pointer" }}>
                        {pill}
                      </button>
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

                {/* Outreach email preview */}
                {outreachEmail && (
                  <div style={{ background: "#F0F7FF", border: "1px solid #DBEAFE", borderRadius: 10, padding: "12px 16px" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#1E40AF", marginBottom: 8 }}>📧 Draft email for {selectedLead.name}</div>
                    <p style={{ fontSize: 13, color: "#1E3A8A", lineHeight: 1.7, margin: "0 0 10px" }}>{outreachEmail}</p>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button style={{ background: "#2563EB", color: "white", border: "none", borderRadius: 7, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Send it</button>
                      <button onClick={() => setOutreachEmail(null)} style={{ background: "white", color: "#6B7280", border: "1px solid #E5E7EB", borderRadius: 7, padding: "6px 14px", fontSize: 12, cursor: "pointer" }}>Discard</button>
                    </div>
                  </div>
                )}

                {/* Chat messages */}
                {messages.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {messages.map((msg, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                        {msg.role === "zarvio" && <ZarvioAvatar size={24} />}
                        <div style={{
                          background: msg.role === "user" ? "#EFF6FF" : "white",
                          border: "1px solid #E5E7EB",
                          borderRadius: 10,
                          padding: "8px 12px",
                          fontSize: 13,
                          color: "#111827",
                          maxWidth: "85%",
                          lineHeight: 1.6,
                          marginLeft: msg.role === "user" ? "auto" : 0,
                        }}>{msg.content}</div>
                      </div>
                    ))}
                    {chatPending && (
                      <div style={{ display: "flex", gap: 8 }}>
                        <ZarvioAvatar size={24} />
                        <div style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 10, padding: "10px 14px" }}>
                          <Skeleton w={100} h={12} />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* ── BOTTOM ZARVIO INPUT BAR ── */}
          <div style={{ borderTop: "1px solid #E5E7EB", padding: "12px 20px", background: "white", flexShrink: 0 }}>
            {/* Proactive suggestion */}
            {suggestion && selectedLead && (
              <div style={{ background: "#F0F7FF", border: "1px solid #DBEAFE", borderRadius: 10, padding: "9px 14px", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div style={{ fontSize: 11, color: "#1E40AF", lineHeight: 1.5 }}>{suggestion}</div>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  <button onClick={() => handleChat(suggestion.split(".")[0])} style={{ background: "#2563EB", color: "white", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Yes</button>
                  <button style={{ background: "white", color: "#9CA3AF", border: "1px solid #E5E7EB", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer" }}>Later</button>
                </div>
              </div>
            )}
            {/* Example pills */}
            {chatPills.length > 0 && (
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
                {chatPills.map((p, i) => (
                  <button key={i} onClick={() => handleChat(p)} style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 6, padding: "3px 8px", fontSize: 11, color: "#374151", cursor: "pointer" }}>{p}</button>
                ))}
              </div>
            )}
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleChat()}
                placeholder={selectedLead ? `Ask Zarvio about ${selectedLead.name.split(" ")[0]}, or type a command...` : "Ask Zarvio anything..."}
                style={{ flex: 1, border: "1.5px solid #E5E7EB", borderRadius: 12, padding: "9px 14px", fontSize: 13, color: "#111827", outline: "none", background: "white" }}
              />
              <button
                onClick={() => handleChat()}
                disabled={chatPending || !chatInput.trim()}
                style={{ width: 32, height: 32, background: "#111827", borderRadius: 8, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: chatInput.trim() ? "pointer" : "default", opacity: chatInput.trim() ? 1 : 0.4 }}
              >
                <ArrowUp style={{ width: 16, height: 16, color: "white" }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
