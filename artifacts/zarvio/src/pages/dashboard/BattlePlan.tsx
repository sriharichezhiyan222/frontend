import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Target, Handshake, Mail, ArrowRight, Lightbulb, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BattlePlan() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Background particles animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    const particles = Array.from({length: 50}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2
    }));

    let animationId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.1)';
      
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if(p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      animationId = requestAnimationFrame(render);
    };
    render();
    
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <DashboardLayout>
      {/* Background canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-[-1]" />
      
      {/* Greeting Card */}
      <div className="bg-gradient-hero rounded-[20px] p-8 md:p-10 text-white mb-8 relative overflow-hidden shadow-lg">
        <div className="absolute -right-24 -top-24 w-[400px] h-[400px] bg-blue-500/30 blur-[80px] rounded-full" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="text-gray-300 text-sm mb-2">Good morning! ☀️</div>
            <h1 className="text-3xl md:text-[32px] font-extrabold tracking-tight">
              Here's your battle plan <span className="text-blue-300 block sm:inline">for today.</span>
            </h1>
            <div className="text-gray-300 text-sm mt-3">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
          </div>
          
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <div className="bg-green-500/20 border border-green-500/30 text-green-200 px-4 py-2 rounded-full text-sm font-semibold flex justify-between items-center gap-4">
              <span>5 Hot Leads</span> <ArrowRight className="w-4 h-4" />
            </div>
            <div className="bg-blue-500/20 border border-blue-500/30 text-blue-200 px-4 py-2 rounded-full text-sm font-semibold flex justify-between items-center gap-4">
              <span>3 Deals Active</span> <ArrowRight className="w-4 h-4" />
            </div>
            <div className="bg-purple-500/20 border border-purple-500/30 text-purple-200 px-4 py-2 rounded-full text-sm font-semibold flex justify-between items-center gap-4">
              <span>8 Emails Ready</span> <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4">
            <Target className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-gray-500 text-[13px] font-bold uppercase tracking-wider mb-1">Hot Leads</div>
          <div className="text-4xl font-extrabold text-gray-900 mb-2">5</div>
          <div className="text-green-600 text-xs font-semibold">+2 since yesterday</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4">
            <Handshake className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-gray-500 text-[13px] font-bold uppercase tracking-wider mb-1">Deals in Progress</div>
          <div className="text-4xl font-extrabold text-gray-900 mb-2">3</div>
          <div className="text-blue-600 text-xs font-semibold">$47K potential pipeline</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center mb-4">
            <Mail className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-gray-500 text-[13px] font-bold uppercase tracking-wider mb-1">Emails to Send</div>
          <div className="text-4xl font-extrabold text-gray-900 mb-2">8</div>
          <div className="text-purple-600 text-xs font-semibold">AI drafted all of them</div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-gray-900 flex items-baseline gap-2">
          Your AI recommends <span className="text-sm font-normal text-gray-500">Based on pipeline activity</span>
        </h2>
        
        <div className="mt-4 grid gap-4">
          <div className="bg-white border border-gray-200 border-l-4 border-l-red-600 rounded-xl p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-red-600 text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                🔥 Strike Now
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-1">Anna Schmidt opened your email 4 times this morning.</h3>
              <p className="text-[13px] text-gray-500">CEO at SkyLayer Consulting · 90% close score</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">Open Deal Room</Button>
              <Button size="sm" variant="outline">Send Follow Up</Button>
            </div>
          </div>

          <div className="bg-white border border-gray-200 border-l-4 border-l-blue-600 rounded-xl p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-blue-600 text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                📞 Call Today
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-1">Michael Chang hasn't replied in 3 days. Vendor contract ends soon.</h3>
              <p className="text-[13px] text-gray-500">CTO · NetCore Solutions</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">Get Call Script</Button>
              <Button size="sm" variant="outline">Send Email</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Pipeline this week</h2>
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <div className="flex justify-between items-end mb-4">
              <div className="flex-1">
                <div className="text-[13px] text-gray-500 font-medium mb-1">Leads</div>
                <div className="text-2xl font-bold text-gray-900">47</div>
              </div>
              <div className="text-xs text-gray-400 font-medium pb-2 px-2">49% →</div>
              <div className="flex-1">
                <div className="text-[13px] text-gray-500 font-medium mb-1">Contacted</div>
                <div className="text-2xl font-bold text-gray-900">23</div>
              </div>
              <div className="text-xs text-gray-400 font-medium pb-2 px-2">21% →</div>
              <div className="flex-1">
                <div className="text-[13px] text-gray-500 font-medium mb-1">Negotiation</div>
                <div className="text-2xl font-bold text-gray-900">5</div>
              </div>
              <div className="text-xs text-gray-400 font-medium pb-2 px-2">40% →</div>
              <div className="flex-1">
                <div className="text-[13px] text-gray-500 font-medium mb-1">Closed</div>
                <div className="text-2xl font-bold text-gray-900">2</div>
              </div>
            </div>
            
            <div className="flex h-3 rounded-full overflow-hidden bg-gray-100 gap-1">
              <div className="bg-blue-400 w-1/2 rounded-l-full" />
              <div className="bg-purple-400 w-1/4" />
              <div className="bg-orange-400 w-[10%]" />
              <div className="bg-green-500 w-[5%] rounded-r-full" />
            </div>
          </div>
          
          {/* AI Insight */}
          <div className="mt-8 bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 rounded-2xl p-6 lg:p-8 shadow-sm">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-600 mb-2">Weekly insight from your AI</div>
                <p className="text-[15px] text-gray-800 leading-relaxed font-medium mb-3">
                  IT Services companies in Europe are closing 40% faster than other segments. Double down here next week for maximum ROI.
                </p>
                <a href="#" className="text-[13px] font-semibold text-blue-600 hover:text-blue-700">View Full Report →</a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent activity</h2>
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
              {[
                { color: 'bg-green-500', text: 'Lead scored — Sarah Jenkins (HIGH 85)', time: '2h ago' },
                { color: 'bg-blue-500', text: 'Email sent — Michael Chang', time: '3h ago' },
                { color: 'bg-purple-500', text: 'Deal Room opened — Anna Schmidt', time: '4h ago' },
                { color: 'bg-gray-400', text: '5 leads imported — fintech_leads.csv', time: 'Yesterday' },
                { color: 'bg-green-500', text: 'Deal closed — James Wilson — $18K', time: '2 days ago' },
              ].map((item, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className={`w-5 h-5 rounded-full border-4 border-white ${item.color} shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 transform -translate-x-1/2`} />
                  <div className="w-full md:w-[calc(50%-1.5rem)] ml-8 md:ml-0 px-4 py-3 bg-gray-50 rounded-lg border border-gray-100 shadow-sm flex flex-col">
                    <span className="text-sm font-medium text-gray-900">{item.text}</span>
                    <span className="text-[11px] text-gray-500 mt-1">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
