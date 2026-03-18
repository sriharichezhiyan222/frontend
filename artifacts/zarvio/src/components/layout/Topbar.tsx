import { Bell, Search, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Topbar() {
  const user = JSON.parse(localStorage.getItem("zarvio_auth") || '{"name":"User"}');

  return (
    <header className="fixed top-0 left-0 md:left-[64px] right-0 h-14 bg-white/95 backdrop-blur-md border-b border-gray-200 z-[40] flex items-center px-6 gap-4 transition-all duration-300">
      <div className="flex-1 flex items-center gap-4">
        <h1 className="text-base font-semibold text-gray-900 hidden sm:block">ZarvioAI</h1>
        <div className="relative w-full max-w-sm ml-0 sm:ml-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            placeholder="Search leads, deals..."
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <Button variant="gradient" size="sm" className="hidden sm:flex rounded-full">
          Upgrade to Pro
        </Button>
        <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white font-medium text-sm cursor-pointer shadow-sm">
          {user.name.charAt(0)}
        </div>
      </div>
    </header>
  );
}
