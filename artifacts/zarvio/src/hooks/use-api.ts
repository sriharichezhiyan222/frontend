import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface Lead {
  id: string;
  name: string;
  company: string;
  title: string;
  score: number;
  industry: string;
  location: string;
  email: string;
  email_sent: boolean;
  follow_up_sent: boolean;
  health_score: number;
  first_offer: number;
  last_contact_days: number | null;
  source: "AI Found" | "CSV Import" | "HubSpot";
  funding?: string;
}

const MOCK_LEADS: Lead[] = [
  { id: "1", name: "Anna Schmidt", company: "SkyLayer Consulting", title: "CEO", score: 90, industry: "IT Services", location: "Berlin", email: "anna@skylayer.io", email_sent: true, follow_up_sent: false, health_score: 88, first_offer: 25000, last_contact_days: 0, source: "AI Found", funding: "Series A" },
  { id: "2", name: "Michael Chang", company: "NetCore Solutions", title: "CTO", score: 65, industry: "SaaS", location: "Singapore", email: "m.chang@netcore.io", email_sent: true, follow_up_sent: true, health_score: 62, first_offer: 18000, last_contact_days: 3, source: "CSV Import" },
  { id: "3", name: "David Miller", company: "InfraTech", title: "Head of Infra", score: 78, industry: "IT Services", location: "London", email: "david@infratech.co.uk", email_sent: false, follow_up_sent: false, health_score: 75, first_offer: 22000, last_contact_days: null, source: "AI Found" },
  { id: "4", name: "Sarah Jenkins", company: "Apex Digital", title: "CMO", score: 85, industry: "Marketing", location: "New York", email: "sarah.j@apexdigital.com", email_sent: false, follow_up_sent: false, health_score: 80, first_offer: 30000, last_contact_days: null, source: "HubSpot" },
  { id: "5", name: "James Wilson", company: "CloudPeak", title: "VP Sales", score: 52, industry: "SaaS", location: "Toronto", email: "jwilson@cloudpeak.ca", email_sent: true, follow_up_sent: true, health_score: 48, first_offer: 12000, last_contact_days: 7, source: "CSV Import" },
  { id: "6", name: "Priya Patel", company: "DataStream AI", title: "COO", score: 73, industry: "AI / ML", location: "London", email: "priya@datastream.ai", email_sent: false, follow_up_sent: false, health_score: 70, first_offer: 20000, last_contact_days: null, source: "AI Found", funding: "Seed" },
  { id: "7", name: "Marcus Lee", company: "ScaleOps", title: "CEO", score: 81, industry: "DevOps", location: "Austin", email: "marcus@scaleops.io", email_sent: true, follow_up_sent: false, health_score: 79, first_offer: 28000, last_contact_days: 5, source: "AI Found" },
];

export function useLeads() {
  return useQuery({
    queryKey: ["/prospects"],
    queryFn: async (): Promise<Lead[]> => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return MOCK_LEADS;
    },
  });
}

export function useImportCSV() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_file: File) => {
      await new Promise(resolve => setTimeout(resolve, 2000));
      return { success: true, count: 47 };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/prospects"] }),
  });
}

export function useGenerateOutreach() {
  return useMutation({
    mutationFn: async (_leadId: string) => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      return { message: "Hey, saw your recent funding round. Would love to chat about scaling your revenue team with AI." };
    },
  });
}

export interface ChatMessage {
  role: "user" | "zarvio";
  content: string;
  timestamp: Date;
}

export function useChatZarvio() {
  return useMutation({
    mutationFn: async ({ message, page, context }: { message: string; page: string; context?: Record<string, unknown> }) => {
      await new Promise(resolve => setTimeout(resolve, 1200));
      const lower = message.toLowerCase();
      if (lower.includes("focus") || lower.includes("today")) {
        return { reply: `Based on your pipeline, I'd prioritise Anna Schmidt first — she has a 90% close score and hasn't been followed up. Then reach out to David Miller; he's high-scoring but hasn't been contacted yet. You have ${context?.hot_leads ?? 5} hot leads ready to action.` };
      }
      if (lower.includes("close rate") || lower.includes("low")) {
        return { reply: "Your close rate is being held back by slow follow-up speed. Leads contacted within 1 hour are 3x more likely to respond. Try using the one-click email feature to follow up before noon each day." };
      }
      if (lower.includes("risk") || lower.includes("at risk")) {
        return { reply: "James Wilson has gone 7 days without contact and his score has dropped. Marcus Lee opened your first email but hasn't replied in 5 days — both need immediate re-engagement." };
      }
      if (lower.includes("re-engage")) {
        return { reply: "I'd re-engage Marcus Lee first — he read your email twice and his company is growing fast. Try a short 2-line message referencing his recent LinkedIn post about scaling infrastructure." };
      }
      if (lower.includes("pipeline") || lower.includes("report")) {
        return { reply: `Your pipeline this week: ${context?.total_leads ?? 7} total leads, ${context?.hot_leads ?? 4} hot. Estimated pipeline value is $${((context?.pipeline_value as number) ?? 155000).toLocaleString()}. Contacted: ${context?.emails_sent ?? 3}. Focus on the 4 un-contacted high-scorers to unlock another $60K+ in potential.` };
      }
      return { reply: "I'm analysing your pipeline now. Your strongest opportunity is Anna Schmidt — 90% close score, opened your email, but no follow-up sent. Want me to write the follow-up?" };
    },
  });
}
