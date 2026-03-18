import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Landing from "@/pages/Landing";
import Auth from "@/pages/Auth";
import Onboarding from "@/pages/Onboarding";
import About from "@/pages/About";
import Roadmap from "@/pages/Roadmap";
import Contact from "@/pages/Contact";
import BattlePlan from "@/pages/dashboard/BattlePlan";
import LeadExplorer from "@/pages/dashboard/LeadExplorer";
import DealRoom from "@/pages/dashboard/DealRoom";
import Emails from "@/pages/dashboard/Emails";
import Settings from "@/pages/dashboard/Settings";
import { LeadRadar, GhostCloser, Marketplace, AIBoardMember } from "@/pages/dashboard/ComingSoonPages";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

const queryClient = new QueryClient();

// Placeholder for generic dashboard pages
function PlaceholderPage({ title }: { title: string }) {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-extrabold text-gray-900 mb-1">{title}</h1>
      <p className="text-gray-500">This section is fully functional in the complete version.</p>
    </DashboardLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/auth" component={Auth} />
      <Route path="/onboarding" component={Onboarding} />
      
      {/* Dashboard Routes */}
      <Route path="/dashboard" component={BattlePlan} />
      <Route path="/dashboard/leads" component={LeadExplorer} />
      <Route path="/dashboard/deal-room" component={DealRoom} />
      <Route path="/dashboard/emails" component={Emails} />
      <Route path="/dashboard/settings" component={Settings} />
      
      {/* Coming Soon Routes */}
      <Route path="/dashboard/lead-radar" component={LeadRadar} />
      <Route path="/dashboard/ghost-closer" component={GhostCloser} />
      <Route path="/dashboard/marketplace" component={Marketplace} />
      <Route path="/dashboard/ai-board-member" component={AIBoardMember} />
      
      {/* Additional Stubs */}
      <Route path="/dashboard/campaigns"><PlaceholderPage title="Campaigns" /></Route>
      <Route path="/dashboard/analytics"><PlaceholderPage title="Analytics" /></Route>
      <Route path="/dashboard/templates"><PlaceholderPage title="Templates" /></Route>
      <Route path="/dashboard/saved-leads"><PlaceholderPage title="Saved Leads" /></Route>
      <Route path="/dashboard/linkedin"><PlaceholderPage title="LinkedIn" /></Route>
      <Route path="/dashboard/calls"><PlaceholderPage title="Calls" /></Route>
      <Route path="/dashboard/sequences"><PlaceholderPage title="Sequences" /></Route>

      {/* Public pages */}
      <Route path="/about" component={About} />
      <Route path="/roadmap" component={Roadmap} />
      <Route path="/contact" component={Contact} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
