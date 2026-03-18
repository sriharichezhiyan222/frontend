import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { ZarvioAssistant } from "./ZarvioAssistant";
import { Redirect } from "wouter";

export function DashboardLayout({ children }: { children: ReactNode }) {
  // Auth check
  const isAuth = localStorage.getItem("zarvio_auth");
  if (!isAuth) {
    return <Redirect to="/auth" />;
  }

  // Profile check
  const profile = localStorage.getItem("zarvio_profile");
  if (!profile) {
    return <Redirect to="/onboarding" />;
  }

  return (
    <div className="min-h-screen bg-zarvio-light-bg text-gray-900 font-sans">
      <Sidebar />
      <Topbar />
      <ZarvioAssistant />
      
      <main className="md:ml-[64px] pt-14 min-h-screen transition-all duration-300">
        <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
