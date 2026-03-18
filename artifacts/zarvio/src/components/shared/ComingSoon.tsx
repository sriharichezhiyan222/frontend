import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface ComingSoonProps {
  title: string;
  description: string;
  icon: ReactNode;
  bgClass?: string;
  animation?: ReactNode;
}

export function ComingSoon({ title, description, icon, bgClass = "bg-[#0A0A0F]", animation }: ComingSoonProps) {
  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden ${bgClass}`}>
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-30 pointer-events-none flex items-center justify-center">
        {animation}
      </div>
      
      <div className="relative z-10 text-center max-w-lg mx-auto px-6">
        <div className="w-20 h-20 mx-auto bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20 shadow-glow-blue">
          {icon}
        </div>
        
        <div className="inline-block bg-blue-500/20 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
          Launching Soon
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">{title}</h1>
        <p className="text-gray-400 text-lg leading-relaxed mb-10">
          {description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
          />
          <Button variant="gradient" className="py-3 px-6 h-auto">
            Notify Me
          </Button>
        </div>
        
        <button 
          onClick={() => window.history.back()}
          className="mt-8 text-gray-500 hover:text-white transition-colors text-sm"
        >
          ← Go back to Dashboard
        </button>
      </div>
    </div>
  );
}
