import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Filter, Upload, Plus, Search, ChevronDown, CheckSquare, Settings2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLeads, useImportCSV, type Lead } from "@/hooks/use-api";
import { cn } from "@/lib/utils";

export default function LeadExplorer() {
  const { data: leads = [], isLoading } = useLeads();
  const { mutate: importCsv, isPending: isImporting } = useImportCSV();
  const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set());
  const [showImportModal, setShowImportModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedLeads);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedLeads(newSet);
  };

  const getScoreBadge = (score: number) => {
    if (score >= 70) return <span className="bg-[#D1FAE5] text-[#065F46] text-xs font-bold px-2 py-1 rounded-md">HIGH {score}</span>;
    if (score >= 40) return <span className="bg-[#FEF3C7] text-[#92400E] text-xs font-bold px-2 py-1 rounded-md">MED {score}</span>;
    return <span className="bg-[#FEE2E2] text-[#991B1B] text-xs font-bold px-2 py-1 rounded-md">LOW {score}</span>;
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col h-[calc(100vh-120px)] relative">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Lead Explorer</h1>
            <p className="text-gray-500 text-[15px]">Find, score and manage your ideal prospects</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="gap-2">
              <Filter className="w-4 h-4" /> Filters
            </Button>
            <Button onClick={() => setShowImportModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
              <Upload className="w-4 h-4" /> Import CSV
            </Button>
            <Button variant="outline" className="gap-2">
              <Plus className="w-4 h-4" /> Add Lead
            </Button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-gray-200 rounded-xl p-3 mb-4 flex flex-wrap gap-2 items-center">
          {["Industry", "Job Title", "Company Size", "Location", "Score", "Email Status"].map(f => (
            <button key={f} className="border border-gray-200 rounded-full px-3.5 py-1.5 text-[13px] text-gray-700 hover:border-blue-500 hover:bg-blue-50 flex items-center gap-1.5 transition-colors">
              {f} <ChevronDown className="w-3 h-3 text-gray-400" />
            </button>
          ))}
          <button className="text-blue-600 text-[13px] font-medium ml-2">+ More</button>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by name, company, email..." 
            className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-24 py-3.5 text-[15px] focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-sm transition-all"
          />
          <Button className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 h-10 px-6 rounded-lg text-sm">
            Search
          </Button>
        </div>

        <div className="flex justify-between items-center mb-4 text-[13px]">
          <div className="text-gray-500 font-medium">
            Total: 47 · <span className="text-gray-900">High Priority: 12</span> · Imported: 35
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-500">Sort by:</span>
            <button className="font-medium text-gray-900 flex items-center gap-1 hover:text-blue-600">Score <ChevronDown className="w-3 h-3" /></button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex-1 flex flex-col shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="p-4 w-12"><CheckSquare className="w-4 h-4 opacity-50" /></th>
                  <th className="p-4 cursor-pointer hover:text-gray-700">NAME ↕</th>
                  <th className="p-4 cursor-pointer hover:text-gray-700">COMPANY ↕</th>
                  <th className="p-4 cursor-pointer hover:text-gray-700">TITLE ↕</th>
                  <th className="p-4 cursor-pointer hover:text-gray-700">SCORE ↕</th>
                  <th className="p-4">INDUSTRY</th>
                  <th className="p-4">LOCATION</th>
                  <th className="p-4">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={8} className="p-8 text-center text-gray-500">Loading leads...</td></tr>
                ) : leads.map((lead: Lead, i: number) => (
                  <tr key={lead.id} className={cn("border-b border-gray-100 hover:bg-blue-50/50 transition-colors cursor-pointer", i%2 === 1 ? "bg-gray-50/30" : "bg-white")}>
                    <td className="p-4">
                      <input type="checkbox" className="w-4 h-4 rounded text-blue-600 border-gray-300" checked={selectedLeads.has(lead.id)} onChange={() => toggleSelect(lead.id)} />
                    </td>
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 border border-blue-200 flex items-center justify-center text-blue-700 font-bold text-xs shrink-0">
                        {lead.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-[14px] font-bold text-gray-900">{lead.name}</div>
                        <div className="text-[12px] text-gray-500">{lead.email}</div>
                      </div>
                    </td>
                    <td className="p-4 text-[14px] text-gray-800 font-medium">{lead.company}</td>
                    <td className="p-4 text-[14px] text-gray-600">{lead.title}</td>
                    <td className="p-4">{getScoreBadge(lead.score)}</td>
                    <td className="p-4"><span className="bg-gray-100 text-gray-700 text-[12px] px-2 py-1 rounded-md font-medium">{lead.industry}</span></td>
                    <td className="p-4 text-[13px] text-gray-600">{lead.location}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button size="sm" className="h-7 text-xs bg-blue-600 text-white hover:bg-blue-700">Deal Room</Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs">Outreach</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedLeads.size > 0 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#1E3A8A] text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5">
            <div className="text-[14px] font-semibold">{selectedLeads.size} leads selected</div>
            <div className="w-px h-5 bg-white/20" />
            <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-8 text-xs">Open Deal Rooms</Button>
            <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-8 text-xs">Generate Outreach</Button>
            <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-8 text-xs">Export</Button>
          </div>
        )}
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-8 max-w-[480px] w-full shadow-2xl animate-in zoom-in-95 relative">
            <button onClick={() => setShowImportModal(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="w-5 h-5 rotate-45" /> {/* Use as X for now */}
            </button>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Import Leads</h2>
            
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-colors cursor-pointer mb-4">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <div className="text-[16px] font-bold text-gray-900 mb-1">Drop your CSV file here</div>
              <div className="text-[14px] text-gray-500">or click to browse</div>
              <div className="text-[12px] text-gray-400 mt-4 max-w-[280px] mx-auto">
                Supports CSV with: First Name, Last Name, Email, Title, Company, Industry, Location
              </div>
            </div>
            
            <a href="#" className="text-[13px] text-blue-600 font-medium hover:underline block text-center mb-8">Download sample CSV</a>
            
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setShowImportModal(false)}>Cancel</Button>
              <Button 
                onClick={() => importCsv(new File([], ""))} 
                disabled={isImporting}
                className="bg-blue-600 text-white"
              >
                {isImporting ? "Analyzing..." : "Import & Score with AI"}
              </Button>
            </div>
          </div>
        </div>
      )}

    </DashboardLayout>
  );
}
