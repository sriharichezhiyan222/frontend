import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// Mocked Types
export interface Lead {
  id: string;
  name: string;
  company: string;
  title: string;
  score: number;
  industry: string;
  location: string;
  email: string;
}

// Mock Data
const MOCK_LEADS: Lead[] = [
  { id: "1", name: "Anna Schmidt", company: "SkyLayer Consulting", title: "CEO", score: 90, industry: "IT Services", location: "Berlin", email: "anna@skylayer.io" },
  { id: "2", name: "Michael Chang", company: "NetCore Solutions", title: "CTO", score: 65, industry: "SaaS", location: "Singapore", email: "m.chang@netcore.io" },
  { id: "3", name: "David Miller", company: "InfraTech", title: "Head of Infra", score: 78, industry: "IT Services", location: "London", email: "david@infratech.co.uk" },
  { id: "4", name: "Sarah Jenkins", company: "Apex Digital", title: "CMO", score: 85, industry: "Marketing", location: "New York", email: "sarah.j@apexdigital.com" },
  { id: "5", name: "James Wilson", company: "CloudPeak", title: "VP Sales", score: 52, industry: "SaaS", location: "Toronto", email: "jwilson@cloudpeak.ca" },
];

// Hooks
export function useLeads() {
  return useQuery({
    queryKey: ["/prospects"],
    queryFn: async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 600));
      return MOCK_LEADS;
    },
  });
}

export function useImportCSV() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (file: File) => {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate analysis
      return { success: true, count: 47 };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/prospects"] }),
  });
}

export function useGenerateOutreach() {
  return useMutation({
    mutationFn: async (leadId: string) => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      return { message: "Hey, saw your recent funding round. Would love to chat about scaling your revenue team with AI." };
    }
  });
}
