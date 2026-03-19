import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Mail, Edit3, Send, CheckCircle2, Sparkles } from "lucide-react";

export default function Emails() {
  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Emails</h1>
          <p className="text-gray-500 text-[15px]">Manage your AI-generated outreach</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
          <Edit3 className="w-4 h-4" /> Compose
        </Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex min-h-[600px]">
        {/* Left List */}
        <div className="w-[300px] border-r border-gray-100 bg-gray-50/30 flex flex-col">
          <div className="p-4 border-b border-gray-100">
            <input type="text" placeholder="Search emails..." className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 border-b border-gray-100 bg-blue-50/50 cursor-pointer">
              <div className="flex justify-between items-baseline mb-1">
                <div className="font-bold text-[14px] text-gray-900">Anna Schmidt</div>
                <div className="text-[11px] text-gray-500">10:42 AM</div>
              </div>
              <div className="font-medium text-[13px] text-gray-800 mb-1 truncate">Re: Automation capabilities</div>
              <div className="text-[12px] text-gray-500 line-clamp-1">Thanks for the breakdown. This looks interesting...</div>
            </div>
            {/* Dummy items */}
            {[1,2,3,4].map(i => (
              <div key={i} className="p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-baseline mb-1">
                  <div className="font-bold text-[14px] text-gray-900">Michael Chang</div>
                  <div className="text-[11px] text-gray-500">Yesterday</div>
                </div>
                <div className="font-medium text-[13px] text-gray-800 mb-1 truncate">Optimizing your workflow</div>
                <div className="text-[12px] text-gray-500 line-clamp-1">Just following up on my previous note...</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Detail */}
        <div className="flex-1 flex flex-col bg-white">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Re: Automation capabilities</h2>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">A</div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">Anna Schmidt <span className="text-gray-500 font-normal">&lt;anna@skylayer.io&gt;</span></div>
                  <div className="text-[12px] text-gray-500">To: you@company.com</div>
                </div>
              </div>
              <div className="text-sm text-gray-500">Today, 10:42 AM</div>
            </div>
          </div>
          
          <div className="p-6 flex-1 text-[15px] text-gray-800 leading-relaxed overflow-y-auto">
            <p className="mb-4">Hi there,</p>
            <p className="mb-4">Thanks for the breakdown. This looks interesting. Could we see a demo focused specifically on the CRM sync aspect? Our current solution is very manual and we lose a lot of data context.</p>
            <p className="mb-4">Let me know your availability next Tuesday.</p>
            <p>Best,<br/>Anna</p>
          </div>
          
          <div className="p-4 border-t border-gray-100 bg-gray-50 m-6 rounded-xl border">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide flex items-center gap-1"><Sparkles className="w-3 h-3"/> AI Drafted</div>
              <span className="text-xs text-gray-500">Zarvio drafted a reply based on her request.</span>
            </div>
            <textarea 
              className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500 min-h-[120px] resize-none mb-3"
              defaultValue={`Hi Anna,\n\nAbsolutely. I'd love to show you how our two-way CRM sync eliminates manual data entry completely. \n\nI have time next Tuesday at 10am or 2pm EST. Do either of those work for you?\n\nBest,`}
            />
            <div className="flex justify-between items-center">
              <Button variant="outline" size="sm">Discard</Button>
              <Button className="bg-blue-600 text-white gap-2 h-9 px-4"><Send className="w-3 h-3"/> Send Reply</Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
