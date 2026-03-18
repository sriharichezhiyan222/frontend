import { useState } from "react";
import { X, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function ZarvioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai'|'user', text: string}[]>([
    { role: 'ai', text: "I've updated your Battle Plan for today. You have 5 hot leads waiting." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if(!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: "I'm analyzing that right now. I'll have a strategy ready in your Deal Room shortly." }]);
    }, 1000);
  };

  return (
    <>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed top-1/2 -translate-y-1/2 bg-[#111118] text-white py-4 px-2 rounded-l-lg text-xs font-medium flex flex-col items-center gap-2 z-[60] transition-all duration-300 shadow-[-4px_0_15px_rgba(0,0,0,0.1)]",
          isOpen ? "right-[260px]" : "right-0"
        )}
        style={{ writingMode: 'vertical-rl' }}
      >
        <span>Zarvio</span>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mt-2" />
      </button>

      {/* Panel */}
      <div className={cn(
        "fixed right-0 top-14 h-[calc(100vh-56px)] w-[260px] bg-white border-l border-gray-200 z-[50] flex flex-col transition-transform duration-300 shadow-2xl",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <div>
              <div className="text-[15px] font-semibold text-gray-900">Zarvio</div>
              <div className="text-[11px] text-gray-500">AI Assistant</div>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
          {messages.map((msg, i) => (
            <div key={i} className={cn("flex flex-col", msg.role === 'user' ? "items-end" : "items-start")}>
              <span className={cn("text-[10px] mb-1", msg.role === 'user' ? "text-blue-600" : "text-gray-500")}>
                {msg.role === 'user' ? "You" : "Zarvio"}
              </span>
              <div className={cn(
                "p-3 rounded-2xl text-[13px] leading-relaxed max-w-[90%]",
                msg.role === 'user' ? "bg-blue-50 text-blue-900 rounded-tr-sm" : "bg-gray-100 text-gray-800 rounded-tl-sm"
              )}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 bg-white border-t border-gray-100">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-[10px] text-gray-400 w-full font-medium uppercase tracking-wider">Suggestions</span>
            <button className="text-[11px] border border-gray-200 rounded-full px-3 py-1 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors">Draft email to Anna</button>
            <button className="text-[11px] border border-gray-200 rounded-full px-3 py-1 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors">Analyze pipeline</button>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask Zarvio..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-blue-500"
            />
            <button 
              onClick={handleSend}
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
