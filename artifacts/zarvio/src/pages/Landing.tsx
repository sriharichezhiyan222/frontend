import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, Shield, Sparkles, TrendingUp, CheckCircle2, ChevronRight, Github, Twitter, Linkedin, Radio, Handshake, Ghost, RefreshCw, ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";

function WireframeSphere() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>{`
          @keyframes rotateSphere { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes rotateSlowX { from { transform: rotateX(0deg) rotateY(20deg); } to { transform: rotateX(360deg) rotateY(20deg); } }
          .sphere-ring { animation: rotateSphere linear infinite; transform-origin: 200px 200px; }
          .sphere-ring-1 { animation-duration: 8s; }
          .sphere-ring-2 { animation-duration: 12s; animation-direction: reverse; }
          .sphere-ring-3 { animation-duration: 16s; }
          .sphere-ring-4 { animation-duration: 20s; animation-direction: reverse; }
        `}</style>
      </defs>
      <circle cx="200" cy="200" r="150" fill="none" stroke="#2563EB" strokeWidth="0.5" strokeOpacity="0.6"/>
      <ellipse className="sphere-ring sphere-ring-1" cx="200" cy="200" rx="150" ry="40" fill="none" stroke="#2563EB" strokeWidth="0.8" strokeOpacity="0.5"/>
      <ellipse className="sphere-ring sphere-ring-2" cx="200" cy="200" rx="150" ry="70" fill="none" stroke="#3B82F6" strokeWidth="0.8" strokeOpacity="0.4"/>
      <ellipse className="sphere-ring sphere-ring-3" cx="200" cy="200" rx="150" ry="110" fill="none" stroke="#60A5FA" strokeWidth="0.8" strokeOpacity="0.3"/>
      <ellipse className="sphere-ring sphere-ring-4" cx="200" cy="200" rx="150" ry="145" fill="none" stroke="#93C5FD" strokeWidth="0.6" strokeOpacity="0.2"/>
      <ellipse cx="200" cy="200" rx="40" ry="150" fill="none" stroke="#2563EB" strokeWidth="0.8" strokeOpacity="0.5"/>
      <ellipse cx="200" cy="200" rx="80" ry="150" fill="none" stroke="#3B82F6" strokeWidth="0.6" strokeOpacity="0.35"/>
      <ellipse cx="200" cy="200" rx="120" ry="150" fill="none" stroke="#60A5FA" strokeWidth="0.6" strokeOpacity="0.25"/>
    </svg>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white overflow-hidden selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0A0A0F]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-lg leading-none">Z</span>
            </div>
            <span className="font-bold text-xl tracking-tight">ZarvioAI</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          
          <div className="flex items-center gap-4">
            <Link href="/auth" className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block">
              Sign in
            </Link>
            <Link href="/auth">
              <Button variant="gradient" size="pill">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        
        {/* Animated SVG Sphere */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px]">
            <WireframeSphere />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-gray-300">The AI Revenue Team for Every Business</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6"
          >
            Your AI Revenue Team.<br/>
            <span className="text-gradient">Always Closing.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Join thousands of founders replacing expensive sales teams with AI. Find leads, negotiate deals, and close revenue automatically.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/auth">
              <Button variant="gradient" size="lg" className="w-full sm:w-auto text-lg px-10 h-14 rounded-full">
                Start for Free <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-10 h-14 rounded-full border-white/20 text-white hover:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/10">
              Watch Demo ▶
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-10">
            <div>
              <div className="text-3xl font-bold text-white mb-1">10,000+</div>
              <div className="text-sm text-gray-400">Leads Analyzed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">3x</div>
              <div className="text-sm text-gray-400">Higher Close Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">$2M+</div>
              <div className="text-sm text-gray-400">Pipeline Generated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-[#0F0F17] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything your revenue team does. <span className="text-gradient">Automated.</span></h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#111118] border border-[#1E1E2E] p-8 rounded-3xl hover:border-blue-500/50 transition-colors group">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Radio className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">Lead Radar <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">Coming Soon</span></h3>
              <p className="text-gray-400 leading-relaxed">Monitors the internet 24/7 for buying signals. We find prospects exactly when they are ready to buy.</p>
            </div>
            
            <div className="bg-[#111118] border border-[#1E1E2E] p-8 rounded-3xl hover:border-purple-500/50 transition-colors group">
              <div className="w-14 h-14 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">AI Deal Room</h3>
              <p className="text-gray-400 leading-relaxed">Personalized microsites for every prospect. AI analyzes their engagement and recommends exactly what to say next.</p>
            </div>

            <div className="bg-[#111118] border border-[#1E1E2E] p-8 rounded-3xl hover:border-green-500/50 transition-colors group">
              <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">Ghost Closer <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">Coming Soon</span></h3>
              <p className="text-gray-400 leading-relaxed">Your live AI co-pilot during sales calls. Whispers objection handling and closing lines in real-time.</p>
            </div>

            <div className="bg-[#111118] border border-[#1E1E2E] p-8 rounded-3xl hover:border-orange-500/50 transition-colors group">
              <div className="w-14 h-14 bg-orange-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-7 h-7 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">Lead Marketplace <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">Coming Soon</span></h3>
              <p className="text-gray-400 leading-relaxed">Turn wasted leads into cash. Sell leads that don't fit your business to other Zarvio users automatically.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-[#0A0A0F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, transparent pricing</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
            {/* Free */}
            <div className="bg-[#111118] border border-[#1E1E2E] p-8 rounded-3xl">
              <h3 className="text-xl font-medium text-gray-400 mb-2">Free</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-gray-500 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8">
                {['50 leads per month', '3 Deal Rooms', 'Basic analytics', 'Community support'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> {feature}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-full h-12 text-white border-white/20 dark:border-white/20 hover:bg-white/10 dark:hover:bg-white/10 dark:text-white">Get Started</Button>
            </div>

            {/* Pro */}
            <div className="bg-[#111118] border border-blue-500 p-8 rounded-3xl relative transform md:scale-105 shadow-glow-blue z-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-primary text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                MOST POPULAR
              </div>
              <h3 className="text-xl font-medium text-blue-400 mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-6">$49<span className="text-lg text-gray-500 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8">
                {['Unlimited leads', 'Full AI Deal Room', 'Email sending', 'Advanced analytics', 'AI outreach generator', 'Priority support'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-100">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> {feature}
                  </li>
                ))}
              </ul>
              <Button variant="gradient" className="w-full rounded-full h-12 text-base">Start Pro Trial</Button>
            </div>

            {/* Agency */}
            <div className="bg-[#111118] border border-[#1E1E2E] p-8 rounded-3xl">
              <h3 className="text-xl font-medium text-gray-400 mb-2">Agency</h3>
              <div className="text-4xl font-bold mb-6">$149<span className="text-lg text-gray-500 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8">
                {['Everything in Pro', 'White label', '5 team seats', 'API access', 'Dedicated support'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> {feature}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-full h-12 text-white border-white/20 dark:border-white/20 hover:bg-white/10 dark:hover:bg-white/10 dark:text-white">Contact Sales</Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-gradient-hero rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full mix-blend-screen" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Your AI revenue team <span className="text-gradient block mt-2">is waiting.</span></h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Join thousands of founders replacing expensive sales teams with AI.</p>
            <Link href="/auth">
              <Button className="bg-white text-blue-900 hover:bg-gray-100 h-14 px-10 text-lg rounded-full shadow-xl hover:scale-105 transition-transform">
                Start for Free <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0A0A0F] border-t border-[#1E1E2E] pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-lg leading-none">Z</span>
                </div>
                <span className="font-bold text-xl">ZarvioAI</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">ZarvioAI is the AI revenue team for every business on earth.</p>
              <div className="flex items-center gap-4">
                <button className="w-10 h-10 rounded-full border border-[#1E1E2E] flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-colors"><Twitter className="w-4 h-4" /></button>
                <button className="w-10 h-10 rounded-full border border-[#1E1E2E] flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-colors"><Linkedin className="w-4 h-4" /></button>
                <button className="w-10 h-10 rounded-full border border-[#1E1E2E] flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-colors"><Github className="w-4 h-4" /></button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Roadmap</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Legal</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-[#1E1E2E] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <div>© 2025 ZarvioAI. Built for the builders.</div>
            <div>Made with ❤️ for founders</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
