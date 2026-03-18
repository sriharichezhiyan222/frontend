import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { User, Target, Link as LinkIcon, CreditCard, Bell, Key, Users, Palette, CheckCircle2, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  const TABS = [
    { id: "profile", label: "Profile", icon: User },
    { id: "service", label: "My Service", icon: Target },
    { id: "integrations", label: "Integrations", icon: LinkIcon },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "api", label: "API Keys", icon: Key },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Settings</h1>
        <p className="text-gray-500 text-[15px]">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-[220px] flex-shrink-0 space-y-1">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[14px] font-medium transition-colors text-left",
                activeTab === tab.id 
                  ? "bg-blue-50 text-blue-700" 
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <tab.icon className={cn("w-4 h-4", activeTab === tab.id ? "text-blue-600" : "text-gray-400")} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm min-h-[600px]">
          {activeTab === "profile" && (
            <div className="max-w-2xl">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Profile Information</h2>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center text-white text-3xl font-bold">
                  U
                </div>
                <div>
                  <Button variant="outline" size="sm" className="mb-2 block">Change Photo</Button>
                  <button className="text-[13px] text-gray-500 hover:text-red-600 font-medium">Remove</button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="space-y-1.5">
                  <label className="text-[13px] font-bold text-gray-700">Full Name</label>
                  <input type="text" defaultValue="Demo User" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-bold text-gray-700">Email Address</label>
                  <input type="email" defaultValue="demo@zarvio.ai" disabled className="w-full border border-gray-200 bg-gray-50 text-gray-500 rounded-lg px-3 py-2.5 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-bold text-gray-700">Company</label>
                  <input type="text" defaultValue="Zarvio Inc." className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-bold text-gray-700">Phone</label>
                  <input type="tel" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500" />
                </div>
              </div>
              
              <Button className="bg-blue-600 text-white">Save Changes</Button>
            </div>
          )}

          {activeTab === "billing" && (
            <div className="max-w-3xl">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Plan & Billing</h2>
              
              <div className="border-2 border-blue-500 bg-blue-50/30 rounded-2xl p-8 mb-8 relative">
                <div className="absolute top-6 right-6 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Current Plan</div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-6">Free Plan</h3>
                
                <div className="space-y-6 mb-8">
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-gray-600">Leads this month</span>
                      <span className="text-gray-900">32 / 50</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-[64%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-gray-600">Deal Rooms used</span>
                      <span className="text-gray-900">2 / 3</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-[66%]" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Button variant="gradient" className="h-12 px-8 text-base">Upgrade to Pro</Button>
                  <span className="text-[13px] text-gray-500 font-medium">Unlock unlimited leads + all features</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">Developer API</h2>
              <p className="text-gray-500 text-sm mb-8">Use ZarvioAI's API to integrate with your own tools</p>
              
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8">
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Your API Key</label>
                <div className="flex gap-3 mb-4">
                  <div className="bg-white border border-gray-300 rounded-lg px-4 py-3 font-mono text-sm flex-1 text-gray-600 flex items-center">
                    zv_live_••••••••••••••••••••••••
                  </div>
                  <Button variant="outline">Reveal</Button>
                  <Button className="bg-blue-600 text-white">Copy</Button>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Created: March 10, 2025</span>
                  <button className="text-red-600 font-medium hover:underline">Regenerate Key</button>
                </div>
              </div>

              <div className="bg-[#111118] text-gray-300 rounded-xl p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                <div className="text-blue-400 mb-2">// Example Request</div>
                <span className="text-pink-400">curl</span> -X POST \<br/>
                &nbsp;&nbsp;https://api.zarvio.ai/v1/leads \<br/>
                &nbsp;&nbsp;-H <span className="text-green-400">"Authorization: Bearer YOUR_KEY"</span>
              </div>
            </div>
          )}

          {/* Just placeholders for other tabs to show completeness of structure */}
          {["service", "integrations", "notifications", "appearance"].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Settings2 className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Settings Section</h3>
              <p className="text-gray-500 text-sm max-w-sm">This section contains preferences that are customized based on the onboarding flow.</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

