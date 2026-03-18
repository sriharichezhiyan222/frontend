import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  
  // Form State
  const [service, setService] = useState("");
  const [dealSize, setDealSize] = useState("");
  const [targetTitles, setTargetTitles] = useState<string[]>([]);

  const handleComplete = () => {
    localStorage.setItem("zarvio_profile", JSON.stringify({
      completed: true,
      service,
      dealSize,
      targetTitles,
      created_at: new Date().toISOString()
    }));
    
    setStep(4);
    setTimeout(() => {
      setLocation("/dashboard");
    }, 2500);
  };

  const DEAL_SIZES = [
    { id: "$1K - $5K", label: "Project or small retainer" },
    { id: "$5K - $20K", label: "Mid-size engagements" },
    { id: "$20K - $100K", label: "Enterprise deals" },
    { id: "$100K+", label: "Large contracts" },
  ];

  const TITLES = [
    "CEO / Founder", "CTO", "VP Sales", "Head of Department", 
    "Director", "Procurement Manager", "IT Manager", "Marketing Director", "Anyone"
  ];

  if (step === 4) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-8 border border-green-500/30"
        >
          <Check className="w-12 h-12 text-green-500" strokeWidth={3} />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-4xl font-bold text-white mb-3"
        >
          You're all set!
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="text-gray-400 text-lg mb-8"
        >
          ZarvioAI is now personalised for you.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="flex items-center gap-3 text-blue-400 font-medium"
        >
          <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          Your AI agents are activating...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex flex-col items-center pt-20 px-4">
      {/* Header & Progress */}
      <div className="w-full max-w-[560px] flex flex-col items-center mb-10">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-8">
          <span className="text-white font-bold text-xl leading-none">Z</span>
        </div>
        <div className="flex items-center gap-3">
          {[1,2,3].map(i => (
            <div key={i} className={cn(
              "w-2.5 h-2.5 rounded-full transition-all duration-300",
              step === i ? "bg-blue-500 w-8" : step > i ? "bg-blue-500" : "border border-[#2A2A3E] bg-[#0A0A0F]"
            )} />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full max-w-[560px] bg-[#111118] border border-[#1E1E2E] rounded-3xl p-10 shadow-2xl relative"
        >
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">What are you selling?</h2>
              <p className="text-gray-400 text-sm mb-8">Zarvio personalises everything based on your answer</p>
              
              <textarea 
                value={service}
                onChange={e => setService(e.target.value)}
                placeholder="e.g. Cloud consulting to IT companies in Europe"
                className="w-full bg-[#0A0A0F] border border-[#2A2A3E] rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all min-h-[120px] resize-none mb-4"
              />
              
              <div className="flex flex-wrap gap-2 mb-8">
                {["Cloud Consulting", "AI Automation", "Marketing Services", "SaaS Software"].map(pill => (
                  <button 
                    key={pill} 
                    onClick={() => setService(pill)}
                    className="text-xs border border-[#2A2A3E] rounded-full px-3 py-1.5 text-gray-400 hover:text-white hover:border-blue-500 transition-colors"
                  >
                    {pill}
                  </button>
                ))}
              </div>

              <Button 
                onClick={() => setStep(2)} 
                disabled={!service.trim()}
                variant="gradient" 
                className="w-full h-12 rounded-full"
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">What's your typical deal size?</h2>
              <p className="text-gray-400 text-sm mb-8">This calibrates your negotiation strategies</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {DEAL_SIZES.map(ds => (
                  <button 
                    key={ds.id}
                    onClick={() => setDealSize(ds.id)}
                    className={cn(
                      "p-5 rounded-2xl border text-left transition-all relative",
                      dealSize === ds.id 
                        ? "border-blue-500 bg-blue-500/10" 
                        : "border-[#2A2A3E] hover:border-gray-500"
                    )}
                  >
                    {dealSize === ds.id && <Check className="absolute top-4 right-4 w-5 h-5 text-blue-500" />}
                    <div className={cn("text-lg font-bold mb-1", dealSize === ds.id ? "text-blue-400" : "text-white")}>{ds.id}</div>
                    <div className="text-xs text-gray-500">{ds.label}</div>
                  </button>
                ))}
              </div>

              <Button 
                onClick={() => setStep(3)} 
                disabled={!dealSize}
                variant="gradient" 
                className="w-full h-12 rounded-full"
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Who makes the buying decision?</h2>
              <p className="text-gray-400 text-sm mb-8">We'll prioritise these roles in your lead scoring</p>
              
              <div className="flex flex-wrap gap-3 mb-10">
                {TITLES.map(title => {
                  const isSelected = targetTitles.includes(title);
                  return (
                    <button 
                      key={title}
                      onClick={() => {
                        setTargetTitles(prev => 
                          isSelected ? prev.filter(t => t !== title) : [...prev, title]
                        )
                      }}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                        isSelected 
                          ? "border-blue-500 bg-blue-500/15 text-blue-400" 
                          : "border-[#2A2A3E] text-gray-300 hover:border-gray-500"
                      )}
                    >
                      {title}
                    </button>
                  );
                })}
              </div>

              <Button 
                onClick={handleComplete} 
                disabled={targetTitles.length === 0}
                variant="gradient" 
                className="w-full h-12 rounded-full"
              >
                Let's go <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
