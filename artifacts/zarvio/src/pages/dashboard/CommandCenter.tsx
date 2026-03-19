import { useState, useRef } from "react";
import { Link } from "wouter";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLeads, useChatZarvio, type ChatMessage } from "@/hooks/use-api";
import { ArrowUp } from "lucide-react";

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
  orangeLight: "#FCD34D",
  red: "#EF4444",
};

function Skeleton({ w, h, r = 6 }: { w: string | number; h: number; r?: number }) {
  return (
    <div style={{ width: w, height: h, borderRadius: r, background: `linear-gradient(90deg, ${C.surface2} 25%, ${C.border2} 50%, ${C.surface2} 75%)`, backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />
  );
}

function StatCard({ label, value, sub, subColor, progress, isLoading }: {
  label: string; value: string; sub: string; subColor: string; progress: number; isLoading: boolean;
}) {
  return (
    <div style={{ background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: "14px 16px" }}>
      <div style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>{label}</div>
      {isLoading
        ? <><Skeleton w="60%" h={26} /><div style={{ height: 6 }} /><Skeleton w="80%" h={12} /></>
        : <>
          <div style={{ fontSize: 26, fontWeight: 700, color: C.text, letterSpacing: "-0.5px", marginBottom: 4 }}>{value}</div>
          <div style={{ fontSize: 11, color: subColor, marginBottom: 10 }}>{sub}</div>
        </>
      }
      <div style={{ height: 6, borderRadius: 999, background: C.border, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${Math.min(progress, 100)}%`, borderRadius: 999, background: `linear-gradient(90deg, ${C.blue}, ${C.purple})`, transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
}

function ZarvioAvatar({ size = 20 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ color: "white", fontWeight: 700, fontSize: size * 0.5, lineHeight: 1 }}>Z</span>
    </div>
  );
}

function InsightBox({ text }: { text: string }) {
  return (
    <div style={{ background: `rgba(37,99,235,0.1)`, border: `1px solid rgba(37,99,235,0.2)`, borderRadius: 8, padding: "10px 12px", fontSize: 11, color: C.blueLight, lineHeight: 1.6, marginTop: 12 }}>
      💡 {text}
    </div>
  );
}

function getInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

export default function CommandCenter() {
  const { data: leads = [], isLoading } = useLeads();
  const { mutate: sendChat, isPending: chatPending } = useChatZarvio();
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const hotLeads = leads.filter(l => l.score >= 70);
  const needAction = hotLeads.filter(l => !l.email_sent);
  const emailSent = leads.filter(l => l.email_sent);
  const followUpDue = leads.filter(l => l.email_sent && !l.follow_up_sent && (l.last_contact_days ?? 0) >= 3);
  const pipelineValue = leads.reduce((sum, l) => sum + l.first_offer, 0);
  const replyRate = leads.length ? Math.round((emailSent.length / leads.length) * 100) : 0;
  const topLead = leads.length ? [...leads].sort((a, b) => b.score - a.score)[0] : null;

  const actionItems = leads
    .filter(l => (!l.email_sent && l.score > 70) || (!l.follow_up_sent && l.email_sent && l.score > 50))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const reEngageLeads = leads
    .filter(l => l.email_sent && (l.last_contact_days ?? 0) >= 5)
    .slice(0, 4);

  const contacted = emailSent.length;
  const replied = Math.round(contacted * 0.35);
  const inNegotiation = leads.filter(l => l.health_score > 60).length;

  function handleSend(msg?: string) {
    const text = msg ?? chatInput.trim();
    if (!text) return;
    setChatInput("");
    const userMsg: ChatMessage = { role: "user", content: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    sendChat(
      { message: text, page: "command_center", context: { total_leads: leads.length, hot_leads: hotLeads.length, pipeline_value: pipelineValue, emails_sent: emailSent.length } },
      { onSuccess: (data) => setMessages(prev => [...prev, { role: "zarvio", content: data.reply, timestamp: new Date() }]) }
    );
  }

  const SUGGESTION_PILLS = ["What should I focus on today?", "Why is my close rate low?", "Which deals are at risk?", "Who to re-engage today?"];

  return (
    <DashboardLayout>
      <style>{`
        @keyframes shimmer { to { background-position: -200% 0; } }
        @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>

      {/* ── TOP BAR ── */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: C.text, letterSpacing: "-0.3px", margin: 0 }}>Command Center</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.green, animation: "pulse-dot 1.8s ease-in-out infinite", flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: C.muted }}>{today} · Zarvio is watching your pipeline</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ background: `rgba(16,185,129,0.15)`, color: C.greenLight, fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 999, border: `1px solid rgba(16,185,129,0.25)` }}>
            {isLoading ? "—" : hotLeads.length} hot leads
          </span>
          <span style={{ background: `rgba(245,158,11,0.15)`, color: C.orangeLight, fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 999, border: `1px solid rgba(245,158,11,0.25)` }}>
            {isLoading ? "—" : followUpDue.length} follow ups due
          </span>
          <Link href="/dashboard/leads">
            <button style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`, color: "white", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              + Add Leads
            </button>
          </Link>
        </div>
      </div>

      {/* ── DAILY BRIEF ── */}
      <div style={{ background: C.surface, borderRadius: "0 10px 10px 0", border: `1px solid ${C.border}`, borderLeft: `3px solid ${C.blue}`, padding: "14px 16px", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <ZarvioAvatar size={20} />
          <span style={{ fontSize: 12, fontWeight: 500, color: C.muted }}>Zarvio · today's brief</span>
        </div>
        {isLoading
          ? <><Skeleton w="100%" h={14} /><div style={{ height: 5 }} /><Skeleton w="75%" h={14} /></>
          : <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, margin: 0 }}>
              You have <strong style={{ color: C.text }}>{needAction.length + followUpDue.length} high-priority actions</strong> today.{" "}
              {topLead && <><strong style={{ color: C.text }}>{topLead.name}</strong> scored {topLead.score} — contact now. </>}
              {leads.filter(l => !l.email_sent).length} leads haven't been contacted yet.{" "}
              Your pipeline value stands at <strong style={{ color: C.greenLight }}>${pipelineValue.toLocaleString()}</strong>.
            </p>
        }
        {!isLoading && topLead && (
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            {[
              { label: topLead.name, href: "/dashboard/leads" },
              { label: "View pipeline", href: "/dashboard/analytics" },
              { label: "New campaign", href: "/dashboard/campaigns" },
            ].map((pill, i) => (
              <Link key={i} href={pill.href}>
                <button style={{ background: `rgba(37,99,235,0.12)`, color: C.blueLight, border: `1px solid rgba(37,99,235,0.25)`, borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                  {pill.label}
                </button>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* ── STAT CARDS ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 20 }}>
        <StatCard label="Pipeline Value" isLoading={isLoading} value={`$${(pipelineValue / 1000).toFixed(0)}K`} sub={`${leads.length} deals active`} subColor={C.muted} progress={Math.min((pipelineValue / 200000) * 100, 100)} />
        <StatCard label="Hot Leads" isLoading={isLoading} value={String(hotLeads.length)} sub={`${needAction.length} need action today`} subColor={C.orange} progress={leads.length ? (hotLeads.length / leads.length) * 100 : 0} />
        <StatCard label="Reply Rate" isLoading={isLoading} value={`${replyRate}%`} sub={replyRate > 20 ? "↑ better than avg" : "↓ below avg"} subColor={replyRate > 20 ? C.greenLight : C.red} progress={replyRate} />
        <StatCard label="Emails Sent" isLoading={isLoading} value={String(emailSent.length)} sub={`${replied} replies received`} subColor={C.muted} progress={leads.length ? (emailSent.length / leads.length) * 100 : 0} />
      </div>

      {/* ── 3-COLUMN GRID ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>

        {/* COL 1 — WHAT TO DO NEXT */}
        <div style={{ background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: "14px 14px 12px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>What to do next</span>
            {!isLoading && actionItems.length > 0 && (
              <span style={{ background: `rgba(245,158,11,0.15)`, color: C.orange, border: `1px solid rgba(245,158,11,0.2)`, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 999 }}>
                {actionItems.length} urgent
              </span>
            )}
          </div>
          {isLoading
            ? [1,2,3].map(i => <div key={i} style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: 10, marginBottom: 10 }}><Skeleton w="60%" h={12} /><div style={{ height: 4 }} /><Skeleton w="80%" h={10} /></div>)
            : actionItems.map(lead => {
                const isUrgent = !lead.email_sent && lead.score > 70;
                const isToday = lead.email_sent && !lead.follow_up_sent && (lead.last_contact_days ?? 0) >= 3;
                const dotColor = isUrgent ? C.red : isToday ? C.orange : C.blue;
                const reason = isUrgent ? "Not contacted yet" : `No reply ${lead.last_contact_days}d`;
                return (
                  <div key={lead.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: `1px solid ${C.border}` }}>
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: dotColor, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 500, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lead.name}</div>
                      <div style={{ fontSize: 11, color: C.muted }}>{lead.company} · {lead.score}</div>
                      <div style={{ fontSize: 10, color: dotColor }}>{reason}</div>
                    </div>
                    <Link href="/dashboard/leads">
                      <button style={{ background: `rgba(37,99,235,0.12)`, color: C.blueLight, border: `1px solid rgba(37,99,235,0.2)`, borderRadius: 6, padding: "3px 8px", fontSize: 10, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>Open</button>
                    </Link>
                  </div>
                );
              })
          }
          {!isLoading && (
            <>
              <Link href="/dashboard/leads">
                <div style={{ fontSize: 12, color: C.blue, fontWeight: 500, marginTop: 10, cursor: "pointer" }}>View all {leads.length} leads →</div>
              </Link>
              {topLead && <InsightBox text={`Your top lead ${topLead.name} has a ${topLead.score}% close score. Contact within 24 hours for best results.`} />}
            </>
          )}
        </div>

        {/* COL 2 — PIPELINE FUNNEL */}
        <div style={{ background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: "14px 14px 12px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Pipeline</span>
            <Link href="/dashboard/analytics">
              <span style={{ fontSize: 11, color: C.blue, cursor: "pointer" }}>Full analytics →</span>
            </Link>
          </div>
          {isLoading
            ? [1,2,3,4,5].map(i => <div key={i} style={{ marginBottom: 12 }}><Skeleton w="100%" h={28} /></div>)
            : [
                { label: "Leads", count: leads.length, color: C.blue },
                { label: "Contacted", count: contacted, color: C.purple },
                { label: "Replied", count: replied, color: "#0EA5E9" },
                { label: "Negotiation", count: inNegotiation, color: C.orange },
                { label: "Closed", count: 2, color: C.green },
              ].map((stage, i) => {
                const pct = leads.length > 0 ? Math.round((stage.count / leads.length) * 100) : 0;
                return (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: C.muted, fontWeight: 500 }}>{stage.label}</span>
                      <span style={{ fontSize: 11, color: C.dim }}>{stage.count} · {pct}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 999, background: C.border }}>
                      <div style={{ height: "100%", width: `${pct}%`, borderRadius: 999, background: stage.color }} />
                    </div>
                  </div>
                );
              })
          }
          {!isLoading && <InsightBox text="Your Contacted→Replied rate is 35%. Focus on personalised follow-ups to push more leads into negotiation." />}
        </div>

        {/* COL 3 — CAMPAIGNS + RE-ENGAGE */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Campaigns */}
          <div style={{ background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: "14px 14px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Campaigns</span>
              <Link href="/dashboard/campaigns">
                <span style={{ fontSize: 11, color: C.blue, cursor: "pointer" }}>All campaigns →</span>
              </Link>
            </div>
            {[
              { name: "IT Services Q2 Outreach", leads: 22, sent: 14, replied: 4, replyRate: 28 },
              { name: "SaaS Founders — Cold", leads: 15, sent: 15, replied: 2, replyRate: 13 },
            ].map((c, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: C.text }}>{c.name}</span>
                  <span style={{ background: c.replyRate >= 25 ? `rgba(16,185,129,0.15)` : `rgba(245,158,11,0.15)`, color: c.replyRate >= 25 ? C.greenLight : C.orange, fontSize: 10, fontWeight: 600, padding: "2px 6px", borderRadius: 999 }}>
                    {c.replyRate}% reply
                  </span>
                </div>
                <div style={{ height: 4, borderRadius: 999, background: C.border, marginBottom: 4 }}>
                  <div style={{ height: "100%", width: `${(c.sent / c.leads) * 100}%`, borderRadius: 999, background: `linear-gradient(90deg, ${C.blue}, ${C.purple})` }} />
                </div>
                <div style={{ fontSize: 10, color: C.dim }}>{c.leads} leads · {c.sent} sent · {c.replied} replied</div>
              </div>
            ))}
          </div>

          {/* Re-engage */}
          <div style={{ background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: "14px 14px 12px", flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Re-engage</span>
              {!isLoading && reEngageLeads.length > 0 && (
                <span style={{ background: `rgba(239,68,68,0.15)`, color: "#FCA5A5", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 999, border: `1px solid rgba(239,68,68,0.2)` }}>
                  {reEngageLeads.length} cold
                </span>
              )}
            </div>
            {isLoading
              ? [1,2].map(i => <div key={i} style={{ marginBottom: 8 }}><Skeleton w="100%" h={32} /></div>)
              : reEngageLeads.length === 0
                ? <p style={{ fontSize: 12, color: C.dim }}>No cold leads right now</p>
                : reEngageLeads.map(lead => (
                    <div key={lead.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <div style={{ width: 26, height: 26, borderRadius: "50%", background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ color: "white", fontSize: 9, fontWeight: 700 }}>{getInitials(lead.name)}</span>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 500, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lead.name}</div>
                        <div style={{ fontSize: 10, color: C.dim }}>Gone cold · {lead.last_contact_days}d ago</div>
                      </div>
                      <button onClick={() => handleSend(`Write a re-engagement message for ${lead.name} at ${lead.company}`)} style={{ background: "none", border: "none", color: C.purpleLight, fontSize: 11, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>Ping</button>
                    </div>
                  ))
            }
            {!isLoading && reEngageLeads.length > 0 && (
              <div style={{ fontSize: 12, color: C.blue, marginTop: 4, cursor: "pointer" }}>Re-engage all {reEngageLeads.length} →</div>
            )}
          </div>
        </div>
      </div>

      {/* ── CHAT MESSAGES ── */}
      {messages.length > 0 && (
        <div style={{ marginBottom: 12, display: "flex", flexDirection: "column", gap: 8 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              {msg.role === "zarvio" && <ZarvioAvatar size={24} />}
              <div style={{
                background: msg.role === "user" ? `rgba(37,99,235,0.12)` : C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 10, padding: "8px 12px", fontSize: 13, color: C.text,
                maxWidth: "85%", lineHeight: 1.6, marginLeft: msg.role === "user" ? "auto" : 0,
              }}>{msg.content}</div>
            </div>
          ))}
          {chatPending && (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <ZarvioAvatar size={24} />
              <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "8px 12px" }}>
                <Skeleton w={120} h={12} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── ZARVIO INPUT BAR ── */}
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 16px" }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
          {SUGGESTION_PILLS.map((pill, i) => (
            <button key={i} onClick={() => handleSend(pill)} style={{ background: C.surface2, border: `1px solid ${C.border2}`, borderRadius: 6, padding: "4px 10px", fontSize: 11, color: C.muted, cursor: "pointer", whiteSpace: "nowrap" }}>
              {pill}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            ref={inputRef}
            value={chatInput}
            onChange={e => setChatInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder="Ask Zarvio about your pipeline..."
            style={{ flex: 1, border: `1.5px solid ${C.border2}`, borderRadius: 10, padding: "9px 14px", fontSize: 13, color: C.text, outline: "none", background: C.bg }}
          />
          <button
            onClick={() => handleSend()}
            disabled={chatPending || !chatInput.trim()}
            style={{ width: 32, height: 32, background: "white", borderRadius: 8, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: chatInput.trim() ? "pointer" : "default", opacity: chatInput.trim() ? 1 : 0.4 }}
          >
            <ArrowUp style={{ width: 16, height: 16, color: "#111827" }} />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
