import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ChevronRight, FileText, MessageSquare, Play, Calendar, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DealRoom() {
  return (
    <DashboardLayout>
      <div className="text-sm font-medium text-gray-500 mb-6 flex items-center gap-2">
        <span className="hover:text-gray-900 cursor-pointer">Deal Room</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900">Anna Schmidt</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Panel */}
        <div className="flex-1 space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 border border-blue-200 flex items-center justify-center text-blue-700 font-bold text-2xl">
                  A
                </div>
                <div>
                  <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Anna Schmidt</h1>
                  <p className="text-gray-500 text-sm font-medium">CEO at SkyLayer Consulting</p>
                </div>
              </div>
              <div className="bg-[#D1FAE5] text-[#065F46] text-sm font-bold px-3 py-1.5 rounded-lg border border-[#34D399]">
                HIGH 90 SCORE
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4 py-6 border-y border-gray-100 mb-6">
              <div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Deal Size</div>
                <div className="text-lg font-bold text-gray-900">$20k - $100k</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Status</div>
                <div className="text-lg font-bold text-blue-600">Negotiation</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Last Contact</div>
                <div className="text-lg font-bold text-gray-900">Today</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Next Step</div>
                <div className="text-lg font-bold text-orange-600">Send Proposal</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">AI Strategy & Insights</h3>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-[14px] text-gray-700 leading-relaxed">
                <p className="mb-3">Anna is highly engaged. She opened the last email 4 times and forwarded it to her CTO. The primary objection historically for SkyLayer is implementation time.</p>
                <p className="mb-3 font-semibold text-blue-700">Recommendation:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Send a tailored proposal highlighting the 14-day implementation guarantee.</li>
                  <li>Include the case study from TechCorp (similar size/industry).</li>
                  <li>Suggest a 15-min technical alignment call with her CTO.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Activity/Comm */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Communication History</h3>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 border border-gray-100 bg-gray-50 rounded-xl">
                <Mail className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-baseline justify-between mb-1">
                    <div className="font-bold text-[14px] text-gray-900">Re: Automation capabilities</div>
                    <div className="text-xs text-gray-500">Today, 9:42 AM</div>
                  </div>
                  <p className="text-[13px] text-gray-600 line-clamp-2">Thanks for the breakdown. This looks interesting. Could we see a demo focused specifically on the CRM sync aspect?</p>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4 bg-white">View Full Thread</Button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[320px] space-y-6">
          <div className="bg-[#1A1A27] text-white rounded-2xl p-6 border border-[#2A2A3E]">
            <h3 className="text-[15px] font-bold mb-4 flex items-center gap-2"><Sparkles className="w-4 h-4 text-purple-400" /> AI Actions</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start bg-white/10 hover:bg-white/20 text-white border-none h-11 text-sm">
                <FileText className="w-4 h-4 mr-3 text-blue-400" /> Generate Proposal
              </Button>
              <Button className="w-full justify-start bg-white/10 hover:bg-white/20 text-white border-none h-11 text-sm">
                <MessageSquare className="w-4 h-4 mr-3 text-green-400" /> Draft Reply
              </Button>
              <Button className="w-full justify-start bg-white/10 hover:bg-white/20 text-white border-none h-11 text-sm">
                <Play className="w-4 h-4 mr-3 text-orange-400" /> Start Ghost Closer
              </Button>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-[15px] font-bold text-gray-900 mb-4">Company Profile</h3>
            <div className="space-y-3 text-[13px]">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Industry</span>
                <span className="font-semibold text-gray-900">IT Services</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Employees</span>
                <span className="font-semibold text-gray-900">51 - 200</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Location</span>
                <span className="font-semibold text-gray-900">Berlin, Germany</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-gray-500">Tech Stack</span>
                <span className="font-semibold text-gray-900">HubSpot, AWS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

