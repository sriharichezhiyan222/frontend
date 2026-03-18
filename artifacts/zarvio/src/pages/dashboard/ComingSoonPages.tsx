import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ComingSoon } from "@/components/shared/ComingSoon";
import { Radio, Ghost, RefreshCw, Crown } from "lucide-react";

export function LeadRadar() {
  return (
    <DashboardLayout>
      <ComingSoon 
        title="Lead Radar"
        description="ZarvioAI will monitor the internet 24/7 for buying signals — company funding news, job changes, social posts signaling intent to buy."
        icon={<Radio className="w-10 h-10 text-blue-500" />}
        animation={<div className="w-[600px] h-[600px] rounded-full border border-blue-500/20 flex items-center justify-center relative">
          <div className="w-full h-full rounded-full border border-blue-500/10 absolute animate-ping duration-1000" />
          <div className="w-[1px] h-1/2 bg-gradient-to-t from-transparent to-blue-500/50 absolute top-0 origin-bottom animate-radar" />
        </div>}
      />
    </DashboardLayout>
  );
}

export function GhostCloser() {
  return (
    <DashboardLayout>
      <ComingSoon 
        title="Ghost Closer"
        description="Ghost Closer listens to your sales calls and whispers what to say next — objection responses, pricing suggestions, closing lines — all in real time."
        icon={<Ghost className="w-10 h-10 text-blue-500" />}
        animation={<div className="flex items-center gap-2 h-32">
          {[...Array(15)].map((_, i) => (
            <div key={i} className="w-2 bg-blue-500/30 rounded-full animate-waveform" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>}
      />
    </DashboardLayout>
  );
}

export function Marketplace() {
  return (
    <DashboardLayout>
      <ComingSoon 
        title="Lead Marketplace"
        description="Pass leads that don't fit your business to other ZarvioAI users and earn money automatically."
        icon={<RefreshCw className="w-10 h-10 text-blue-500" />}
      />
    </DashboardLayout>
  );
}

export function AIBoardMember() {
  return (
    <DashboardLayout>
      <ComingSoon 
        title="AI Board Member"
        description="Every Monday, receive a board-level analysis of your pipeline, deals, market opportunities, and exact strategy recommendations."
        icon={<Crown className="w-10 h-10 text-blue-500" />}
      />
    </DashboardLayout>
  );
}
