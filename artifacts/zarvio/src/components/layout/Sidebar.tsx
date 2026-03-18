import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Zap, Search, Radio, Mail, Linkedin, Phone, 
  ListOrdered, Handshake, Ghost, Bookmark, 
  Megaphone, BarChart3, FileText, Crown, RefreshCw,
  Settings, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_SECTIONS = [
  {
    title: "HOME",
    items: [
      { icon: Zap, label: "Battle Plan", path: "/dashboard", badge: "NEW" },
      { icon: Search, label: "Lead Explorer", path: "/dashboard/leads" },
      { icon: Radio, label: "Lead Radar", path: "/dashboard/lead-radar", dot: true },
    ]
  },
  {
    title: "ENGAGE",
    items: [
      { icon: Mail, label: "Emails", path: "/dashboard/emails" },
      { icon: Linkedin, label: "LinkedIn", path: "/dashboard/linkedin", dot: true },
      { icon: Phone, label: "Calls", path: "/dashboard/calls", dot: true },
      { icon: ListOrdered, label: "Sequences", path: "/dashboard/sequences", dot: true },
    ]
  },
  {
    title: "CLOSE",
    items: [
      { icon: Handshake, label: "Deal Room", path: "/dashboard/deal-room", count: 5 },
      { icon: Ghost, label: "Ghost Closer", path: "/dashboard/ghost-closer", dot: true },
      { icon: Bookmark, label: "Saved Leads", path: "/dashboard/saved-leads" },
    ]
  },
  {
    title: "GROW",
    items: [
      { icon: Megaphone, label: "Campaigns", path: "/dashboard/campaigns" },
      { icon: BarChart3, label: "Analytics", path: "/dashboard/analytics" },
      { icon: FileText, label: "Templates", path: "/dashboard/templates" },
      { icon: Crown, label: "AI Board Member", path: "/dashboard/ai-board-member", dot: true },
    ]
  },
  {
    title: "MARKETPLACE",
    items: [
      { icon: RefreshCw, label: "Lead Marketplace", path: "/dashboard/marketplace", dot: true },
    ]
  }
];

export function Sidebar() {
  const [location] = useLocation();
  const [expanded, setExpanded] = useState(false);

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen bg-[#111118] border-r border-[#1E1E2E] z-[50] flex flex-col transition-all duration-250 ease-out group hidden md:flex",
        expanded ? "w-[220px]" : "w-[64px]"
      )}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {/* Header */}
      <div className="h-14 flex items-center px-4 border-b border-[#1E1E2E] shrink-0 overflow-hidden">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-lg leading-none">Z</span>
        </div>
        <span className={cn("text-white font-bold ml-3 transition-opacity duration-200", expanded ? "opacity-100" : "opacity-0")}>
          ZarvioAI
        </span>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-6 scrollbar-hide">
        {NAV_SECTIONS.map((section, idx) => (
          <div key={idx}>
            <div className={cn("text-[10px] uppercase tracking-widest text-gray-500 font-semibold px-3 mb-2 transition-opacity duration-200", expanded ? "opacity-100" : "opacity-0 h-0 overflow-hidden mb-0")}>
              {section.title}
            </div>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = location === item.path;
                return (
                  <Link key={item.path} href={item.path} className="block">
                    <div className={cn(
                      "flex items-center px-3 py-2.5 rounded-xl cursor-pointer transition-all relative group/item",
                      isActive 
                        ? "bg-blue-600/15 text-white" 
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    )}>
                      {isActive && <div className="absolute left-0 top-2 bottom-2 w-1 bg-blue-600 rounded-r-md" />}
                      <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-blue-500" : "")} />
                      
                      <div className={cn("ml-3 flex-1 flex items-center justify-between transition-opacity duration-200 whitespace-nowrap", expanded ? "opacity-100" : "opacity-0 w-0")}>
                        <span className="text-[13px] font-medium">{item.label}</span>
                        {item.badge && <span className="bg-orange-500/20 text-orange-400 text-[10px] px-1.5 py-0.5 rounded font-bold">{item.badge}</span>}
                        {item.count && <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">{item.count}</span>}
                        {item.dot && <span className="w-1.5 h-1.5 rounded-full bg-gray-600" />}
                      </div>

                      {/* Tooltip for collapsed state */}
                      {!expanded && (
                        <div className="absolute left-14 bg-[#1E1E2E] text-white text-xs px-2.5 py-1.5 rounded-md opacity-0 group-hover/item:opacity-100 pointer-events-none transition-opacity duration-150 whitespace-nowrap z-50">
                          {item.label}
                          <div className="absolute top-1/2 -translate-y-1/2 -left-1 border-r-4 border-r-[#1E1E2E] border-y-4 border-y-transparent" />
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-2 border-t border-[#1E1E2E] shrink-0">
        <div className={cn("bg-[#1A1A27] rounded-xl p-3 border border-[#2A2A3E] mb-2 flex items-center transition-all", expanded ? "" : "justify-center")}>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
          <div className={cn("ml-2 whitespace-nowrap transition-opacity duration-200", expanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden ml-0")}>
            <div className="text-white text-xs font-medium">AI Agents Active</div>
            <div className="text-gray-500 text-[10px]">4 agents · 5 leads waiting</div>
          </div>
        </div>

        <div className="flex flex-col space-y-1">
          <Link href="/dashboard/settings" className="block">
            <div className="flex items-center px-3 py-2.5 rounded-xl cursor-pointer text-gray-400 hover:bg-white/5 hover:text-white transition-all">
              <Settings className="w-5 h-5 shrink-0" />
              <span className={cn("ml-3 text-[13px] font-medium transition-opacity duration-200 whitespace-nowrap", expanded ? "opacity-100" : "opacity-0 w-0")}>Settings</span>
            </div>
          </Link>
          <div 
            onClick={() => { localStorage.removeItem("zarvio_auth"); window.location.href = "/auth"; }}
            className="flex items-center px-3 py-2.5 rounded-xl cursor-pointer text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className={cn("ml-3 text-[13px] font-medium transition-opacity duration-200 whitespace-nowrap", expanded ? "opacity-100" : "opacity-0 w-0")}>Sign Out</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
