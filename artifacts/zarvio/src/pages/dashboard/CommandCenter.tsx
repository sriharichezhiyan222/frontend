import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLeads, useChatZarvio, type ChatMessage } from "@/hooks/use-api";
import { ArrowUp, ArrowRight } from "lucide-react";

/* ── Skeleton shimmer ── */
function Skeleton({ w, h, r = 6 }: { w: string | number; h: number; r?: number }) {
  return (
    <div style={{ width: w, height: h, borderRadius: r, background: "linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />
  );
}

/* ── Stat card ── */
function StatCard({ label, value, sub, subColor, progress, isLoading }: {
  label: string; value: string; sub: string; subColor: string; progress: number; isLoading: boolean;
}) {
  return (
    <div style={{ background: "white", borderRadius: 12, border: "1px solid #E5E7EB", padding: "14px 16px" }}>
      <div style={{ fontSize: 11, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>{label}</div>
      {isLoading
        ? <><Skeleton w="60%" h={26} /><div style={{ height: 6 }} /><Skeleton w="80%" h={12} /></>
        : <>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#111827", letterSpacing: "-0.5px", marginBottom: 4 }}>{value}</div>
          <div style={{ fontSize: 11, color: subColor, marginBottom: 10 }}>{sub}</div>
        </>
      }
      <div style={{ height: 6, borderRadius: 999, background: "#F3F4F6", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${Math.min(progress, 100)}%`, borderRadius: 999, background: "linear-gradient(90deg, #2563EB, #7C3AED)", transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
}

/* ── Zarvio avatar ── */
function ZarvioAvatar({ size = 20 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: "linear-gradient(135deg, #2563EB, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ color: "white", fontWeight: 700, fontSize: size * 0.5, lineHeight: 1 }}>Z</span>
    </div>
  );
}

/* ── Insight box ── */
function InsightBox({ text }: { text: string }) {
  return (
    <div style={{ background: "#F0F7FF", border: "1px solid #DBEAFE", borderRadius: 8, padding: "10px 12px", fontSize: 11, color: "#1E40AF", lineHeight: 1.6, marginTop: 12 }}>
      💡 {text}
    </div>
  );
}

export default function CommandCenter() {
  const { data: leads = [], isLoading } = useLeads();
  const { mutate: sendChat, isPending: chatPending } = useChatZarvio();
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [, navigate] = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  /* Derived stats from mock data */
  const hotLeads = leads.filter(l => l.score >= 70);
  const needAction = hotLeads.filter(l => !l.email_sent);
  const emailSent = leads.filter(l => l.email_sent);
  const followUpDue = leads.filter(l => l.email_sent && !l.follow_up_sent && (l.last_contact_days ?? 0) >= 3);
  const pipelineValue = leads.reduce((sum, l) => sum + l.first_offer, 0);
  const replyRate = leads.length ? Math.round((emailSent.length / leads.length) * 100) : 0;

  /* Top lead */
  const topLead = leads.length ? [...leads].sort((a, b) => b.score - a.score)[0] : null;

  /* Action items — leads needing action */
  const actionItems = leads
    .filter(l => (!l.email_sent && l.score > 70) || (!l.follow_up_sent && l.email_sent && l.score > 50))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  /* Re-engage leads — sent email, no reply activity, 5+ days */
  const reEngageLeads = leads
    .filter(l => l.email_sent && (l.last_contact_days ?? 0) >= 5)
    .slice(0, 4);

  /* Pipeline funnel */
  const contacted = emailSent.length;
  const replied = Math.round(contacted * 0.35);
  const inNegotiation = leads.filter(l => l.health_score > 60).length;

  /* Chat submit */
  function handleSend(msg?: string) {
    const text = msg ?? chatInput.trim();
    if (!text) return;
    setChatInput("");
    const userMsg: ChatMessage = { role: "user", content: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    sendChat(
      { message: text, page: "command_center", context: { total_leads: leads.length, hot_leads: hotLeads.length, pipeline_value: pipelineValue, emails_sent: emailSent.length } },
      {
        onSuccess: (data) => {
          setMessages(prev => [...prev, { role: "zarvio", content: data.reply, timestamp: new Date() }]);
        }
      }
    );
  }

  function getInitials(name: string) {
    return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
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
          <h1 style={{ fontSize: 20, fontWeight: 700, color: "#111827", letterSpacing: "-0.3px", margin: 0 }}>Command Center</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#10B981", animation: "pulse-dot 1.8s ease-in-out infinite", flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: "#6B7280" }}>{today} · Zarvio is watching your pipeline</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ background: "#D1FAE5", color: "#065F46", fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 999 }}>
            {isLoading ? "—" : hotLeads.length} hot leads
          </span>
          <span style={{ background: "#FEF3C7", color: "#92400E", fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 999 }}>
            {isLoading ? "—" : followUpDue.length} follow ups due
          </span>
          <Link href="/dashboard/leads">
            <button style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", color: "white", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              + Add Leads
            </button>
          </Link>
        </div>
      </div>

      {/* ── ZARVIO DAILY BRIEF ── */}
      <div style={{ background: "white", borderLeft: "3px solid #2563EB", borderRadius: "0 10px 10px 0", border: "1px solid #E5E7EB", borderLeftColor: "#2563EB", padding: "14px 16px", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <ZarvioAvatar size={20} />
          <span style={{ fontSize: 12, fontWeight: 500, color: "#374151" }}>Zarvio · today's brief</span>
        </div>
        {isLoading
          ? <><Skeleton w="100%" h={14} /><div style={{ height: 5 }} /><Skeleton w="75%" h={14} /></>
          : <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: 0 }}>
              You have <strong>{needAction.length + followUpDue.length} high-priority actions</strong> today.{" "}
              {topLead && <><strong>{topLead.name}</strong> scored {topLead.score} — contact now. </>}
              {leads.filter(l => !l.email_sent).length} leads haven't been contacted yet.{" "}
              Your pipeline value stands at <strong>${pipelineValue.toLocaleString()}</strong>.
            </p>
        }
        {!isLoading && topLead && (
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            <Link href="/dashboard/leads">
              <button style={{ background: "#EFF6FF", color: "#1D4ED8", border: "1px solid #BFDBFE", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                {topLead.name}
              </button>
            </Link>
            <Link href="/dashboard/analytics">
              <button style={{ background: "#EFF6FF", color: "#1D4ED8", border: "1px solid #BFDBFE", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                View pipeline
              </button>
            </Link>
            <Link href="/dashboard/campaigns">
              <button style={{ background: "#EFF6FF", color: "#1D4ED8", border: "1px solid #BFDBFE", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                New campaign
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* ── STAT CARDS ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 20 }}>
        <StatCard
          label="Pipeline Value" isLoading={isLoading}
          value={`$${(pipelineValue / 1000).toFixed(0)}K`}
          sub={`${leads.length} deals active`}
          subColor="#6B7280"
          progress={Math.min((pipelineValue / 200000) * 100, 100)}
        />
        <StatCard
          label="Hot Leads" isLoading={isLoading}
          value={String(hotLeads.length)}
          sub={`${needAction.length} need action today`}
          subColor="#F59E0B"
          progress={leads.length ? (hotLeads.length / leads.length) * 100 : 0}
        />
        <StatCard
          label="Reply Rate" isLoading={isLoading}
          value={`${replyRate}%`}
          sub={replyRate > 20 ? "↑ better than avg" : "↓ below avg"}
          subColor={replyRate > 20 ? "#059669" : "#EF4444"}
          progress={replyRate}
        />
        <StatCard
          label="Emails Sent" isLoading={isLoading}
          value={String(emailSent.length)}
          sub={`${replied} replies received`}
          subColor="#6B7280"
          progress={leads.length ? (emailSent.length / leads.length) * 100 : 0}
        />
      </div>

      {/* ── MAIN 3-COLUMN GRID ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>

        {/* COLUMN 1 — WHAT TO DO NEXT */}
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E5E7EB", padding: "14px 14px 12px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>What to do next</span>
            {!isLoading && actionItems.length > 0 && (
              <span style={{ background: "#FEF3C7", color: "#92400E", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 999 }}>
                {actionItems.length} urgent
              </span>
            )}
          </div>
          {isLoading
            ? [1,2,3].map(i => (
                <div key={i} style={{ borderBottom: "1px solid #F3F4F6", paddingBottom: 10, marginBottom: 10 }}>
                  <Skeleton w="60%" h={12} /><div style={{ height: 4 }} /><Skeleton w="80%" h={10} />
                </div>
              ))
            : actionItems.map(lead => {
                const isUrgent = !lead.email_sent && lead.score > 70;
                const isToday = lead.email_sent && !lead.follow_up_sent && (lead.last_contact_days ?? 0) >= 3;
                const dotColor = isUrgent ? "#EF4444" : isToday ? "#F59E0B" : "#3B82F6";
                const reason = isUrgent ? "Not contacted yet" : `No reply ${lead.last_contact_days}d`;
                return (
                  <div key={lead.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "1px solid #F9FAFB" }}>
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: dotColor, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 500, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lead.name}</div>
                      <div style={{ fontSize: 11, color: "#9CA3AF" }}>{lead.company} · {lead.score}</div>
                      <div style={{ fontSize: 10, color: dotColor }}>{reason}</div>
                    </div>
                    <Link href="/dashboard/leads">
                      <button style={{ background: "#EFF6FF", color: "#1D4ED8", border: "none", borderRadius: 6, padding: "3px 8px", fontSize: 10, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>Open</button>
                    </Link>
                  </div>
                );
              })
          }
          {!isLoading && (
            <>
              <Link href="/dashboard/leads">
                <div style={{ fontSize: 12, color: "#2563EB", fontWeight: 500, marginTop: 10, cursor: "pointer" }}>View all {leads.length} leads →</div>
              </Link>
              {topLead && (
                <InsightBox text={`Your top lead ${topLead.name} has a ${topLead.score}% close score. Contact within 24 hours for best results.`} />
              )}
            </>
          )}
        </div>

        {/* COLUMN 2 — PIPELINE FUNNEL */}
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E5E7EB", padding: "14px 14px 12px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Pipeline</span>
            <Link href="/dashboard/analytics">
              <span style={{ fontSize: 11, color: "#2563EB", cursor: "pointer" }}>Full analytics →</span>
            </Link>
          </div>
          {isLoading
            ? [1,2,3,4,5].map(i => <div key={i} style={{ marginBottom: 12 }}><Skeleton w="100%" h={28} /></div>)
            : [
                { label: "Leads", count: leads.length, color: "#2563EB" },
                { label: "Contacted", count: contacted, color: "#7C3AED" },
                { label: "Replied", count: replied, color: "#0EA5E9" },
                { label: "Negotiation", count: inNegotiation, color: "#F59E0B" },
                { label: "Closed", count: 2, color: "#10B981" },
              ].map((stage, i, arr) => {
                const pct = leads.length > 0 ? Math.round((stage.count / leads.length) * 100) : 0;
                return (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>{stage.label}</span>
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>{stage.count} · {pct}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 999, background: "#F3F4F6" }}>
                      <div style={{ height: "100%", width: `${pct}%`, borderRadius: 999, background: stage.color }} />
                    </div>
                  </div>
                );
              })
          }
          {!isLoading && (
            <InsightBox text={`Your Contacted→Replied rate is 35%. Focus on personalised follow-ups to push more leads into negotiation.`} />
          )}
        </div>

        {/* COLUMN 3 — CAMPAIGNS + RE-ENGAGE */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Campaigns */}
          <div style={{ background: "white", borderRadius: 12, border: "1px solid #E5E7EB", padding: "14px 14px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Campaigns</span>
              <Link href="/dashboard/campaigns">
                <span style={{ fontSize: 11, color: "#2563EB", cursor: "pointer" }}>All campaigns →</span>
              </Link>
            </div>
            {[
              { name: "IT Services Q2 Outreach", leads: 22, sent: 14, replied: 4, replyRate: 28 },
              { name: "SaaS Founders — Cold", leads: 15, sent: 15, replied: 2, replyRate: 13 },
            ].map((c, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: "#111827" }}>{c.name}</span>
                  <span style={{ background: c.replyRate >= 25 ? "#D1FAE5" : "#FEF3C7", color: c.replyRate >= 25 ? "#065F46" : "#92400E", fontSize: 10, fontWeight: 600, padding: "2px 6px", borderRadius: 999 }}>
                    {c.replyRate}% reply
                  </span>
                </div>
                <div style={{ height: 4, borderRadius: 999, background: "#F3F4F6", marginBottom: 4 }}>
                  <div style={{ height: "100%", width: `${(c.sent / c.leads) * 100}%`, borderRadius: 999, background: "linear-gradient(90deg, #2563EB, #7C3AED)" }} />
                </div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{c.leads} leads · {c.sent} sent · {c.replied} replied</div>
              </div>
            ))}
          </div>

          {/* Re-engage */}
          <div style={{ background: "white", borderRadius: 12, border: "1px solid #E5E7EB", padding: "14px 14px 12px", flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Re-engage</span>
              {!isLoading && reEngageLeads.length > 0 && (
                <span style={{ background: "#FEE2E2", color: "#991B1B", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 999 }}>
                  {reEngageLeads.length} cold
                </span>
              )}
            </div>
            {isLoading
              ? [1,2].map(i => <div key={i} style={{ marginBottom: 8 }}><Skeleton w="100%" h={32} /></div>)
              : reEngageLeads.length === 0
                ? <p style={{ fontSize: 12, color: "#9CA3AF" }}>No cold leads right now</p>
                : reEngageLeads.map(lead => (
                    <div key={lead.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <div style={{ width: 26, height: 26, borderRadius: "50%", background: "linear-gradient(135deg, #2563EB, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ color: "white", fontSize: 9, fontWeight: 700 }}>{getInitials(lead.name)}</span>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 500, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lead.name}</div>
                        <div style={{ fontSize: 10, color: "#9CA3AF" }}>Gone cold · {lead.last_contact_days}d ago</div>
                      </div>
                      <button
                        onClick={() => handleSend(`Write a re-engagement message for ${lead.name} at ${lead.company}`)}
                        style={{ background: "none", border: "none", color: "#7C3AED", fontSize: 11, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
                      >Ping</button>
                    </div>
                  ))
            }
            {!isLoading && reEngageLeads.length > 0 && (
              <div style={{ fontSize: 12, color: "#2563EB", marginTop: 4, cursor: "pointer" }}>
                Re-engage all {reEngageLeads.length} →
              </div>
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
                background: msg.role === "user" ? "#EFF6FF" : "white",
                border: "1px solid #E5E7EB",
                borderRadius: 10,
                padding: "8px 12px",
                fontSize: 13,
                color: "#111827",
                maxWidth: "85%",
                lineHeight: 1.6,
                marginLeft: msg.role === "user" ? "auto" : 0,
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          {chatPending && (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <ZarvioAvatar size={24} />
              <div style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 10, padding: "8px 12px" }}>
                <Skeleton w={120} h={12} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── ZARVIO INPUT BAR ── */}
      <div style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 12, padding: "12px 16px" }}>
        {/* Suggestion pills */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
          {SUGGESTION_PILLS.map((pill, i) => (
            <button key={i} onClick={() => handleSend(pill)} style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 6, padding: "4px 10px", fontSize: 11, color: "#374151", cursor: "pointer", whiteSpace: "nowrap" }}>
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
            style={{ flex: 1, border: "1.5px solid #E5E7EB", borderRadius: 10, padding: "9px 14px", fontSize: 13, color: "#111827", outline: "none", background: "white" }}
          />
          <button
            onClick={() => handleSend()}
            disabled={chatPending || !chatInput.trim()}
            style={{ width: 32, height: 32, background: "#111827", borderRadius: 8, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: chatInput.trim() ? "pointer" : "default", opacity: chatInput.trim() ? 1 : 0.4 }}
          >
            <ArrowUp style={{ width: 16, height: 16, color: "white" }} />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

function getInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}
