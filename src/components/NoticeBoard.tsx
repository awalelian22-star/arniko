import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NOTICES } from "../data";
import { Notice } from "../types";
import { Calendar, Tag, ChevronRight, Search, BellRing, Sparkles, X, ArrowUpRight, Award } from "lucide-react";

interface NoticeBoardProps {
  onOpenAdmissions: () => void;
  items?: Notice[];
  sponsorText?: string;
  adsEnabled?: boolean;
}

export default function NoticeBoard({ onOpenAdmissions, items, sponsorText, adsEnabled }: NoticeBoardProps) {
  const [activeTab, setActiveTab] = useState<"all" | "admission" | "routine" | "event" | "general">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  const filterTabs = [
    { value: "all", label: "All Notices" },
    { value: "admission", label: "Admissions" },
    { value: "routine", label: "Routines & Exams" },
    { value: "event", label: "Events" },
    { value: "general", label: "Updates" },
  ];

  const activeNotices = items && items.length > 0 ? items : NOTICES;
  const activeSponsorText = sponsorText || "Get certified in Quantum Systems & Deep Learning via Arniko and IBM Quantum Hub partner courses!";
  const showAds = adsEnabled !== false;

  const filteredNotices = activeNotices.filter((notice) => {
    const matchesTab = activeTab === "all" || notice.category === activeTab;
    const matchesSearch =
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="notices" className="relative py-24 bg-[#0B1120] overflow-hidden">
      {/* Glow Backdrops */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-accent-cyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold font-poppins tracking-[0.25em] uppercase text-accent-cyan"
          >
            Live Announcements
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F8FAFC] mt-2"
          >
            Academic Notice Board
          </motion.h2>
          <p className="text-text-secondary mt-3 text-xs md:text-sm">
            Stay in sync with real-time operational listings, schedules, academic Routines, events, and important admissions statements.
          </p>
        </div>

        {/* Dashboard Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Navigation Tabs, Search Box & Premium Sponsor Box */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Search Frame */}
            <div className="glass-panel p-6 rounded-2xl border-white/[0.04] shadow-md">
              <h4 className="text-xs font-semibold tracking-wider font-poppins text-[#F8FAFC] mb-4 uppercase">
                Filter & Search
              </h4>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Keywords (e.g. routine, exam...)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 glass-input text-xs font-medium placeholder-[#576F93]/60 text-white"
                />
                <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-[#576F93]" />
              </div>

              {/* Quick Tab Selectors */}
              <div className="flex flex-col gap-2 mt-5">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setActiveTab(tab.value as any)}
                    className={`w-full py-3 px-4 rounded-xl text-left text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-between cursor-pointer focus:outline-none ${
                      activeTab === tab.value
                        ? "bg-gradient-to-r from-accent-cyan/20 to-accent-purple/10 border-l-[3px] border-[#38BDF8] text-[#38BDF8] pl-5"
                        : "bg-white/[0.02] border-l-[3px] border-transparent hover:border-[#38BDF8]/40 text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
                    }`}
                  >
                    {tab.label}
                    <ChevronRight className={`w-4 h-4 text-white/30 transition-transform ${activeTab === tab.value ? "translate-x-1 text-[#38BDF8]" : ""}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* SPONSORED BANNER: Monetization integration requested by client */}
            {showAds && (
              <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border-white/[0.05] shadow-lg group">
                <div className="absolute top-0 right-0 px-2.5 py-0.5 bg-accent-purple/20 border-b border-l border-white/10 rounded-bl-lg text-[9px] font-mono uppercase tracking-widest text-[#8B5CF6]">
                  Academic Grant Partner
                </div>
                
                <div className="mt-2">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#38BDF8] font-mono tracking-wider mb-2">
                    <Award className="w-3.5 h-3.5" />
                    <span>ARNIKO RESEARCH INITIATIVE</span>
                  </div>
                  
                  <h5 className="text-xs font-bold text-white leading-snug">
                    {activeSponsorText}
                  </h5>
                  <p className="text-3xs text-text-secondary mt-2 leading-relaxed">
                    Open strictly to Grade XII graduates. Enrollment covers complete course subsidies and advanced lab allocations.
                  </p>

                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-1 mt-4 text-[10px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] hover:brightness-125 transition-all uppercase tracking-widest"
                  >
                    Apply for Grant <ArrowUpRight className="w-3 h-3 text-accent-purple" />
                  </a>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Dynamic filtered Announcement Listing cards */}
          <div className="lg:col-span-8 space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredNotices.length > 0 ? (
                filteredNotices.map((notice) => (
                  <motion.div
                    key={notice.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedNotice(notice)}
                    className={`glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer border-white/[0.04] shadow-md transition-all duration-300 hover:border-accent-cyan/30 hover:shadow-[0_4px_20px_rgba(56,189,248,0.08)] group ${
                      notice.isImportant ? "bg-gradient-to-r from-[#111827]/80 to-[#1D1231]/30 border-[#8B5CF6]/20" : ""
                    }`}
                  >
                    {/* Primary Info */}
                    <div className="space-y-2 flex-grow">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5 text-3xs font-mono text-[#94A3B8] tracking-wider uppercase bg-[#0B1120]/80 px-2 py-1 rounded-md border border-white/5">
                          <Tag className="w-3 h-3 text-[#38BDF8]" />
                          {notice.category}
                        </span>

                        {notice.isImportant && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-3xs font-semibold uppercase tracking-wider animate-pulse">
                            <BellRing className="w-3 h-3 shrink-0" />
                            CRITICAL
                          </span>
                        )}
                        
                        <span className="text-3xs text-[#94A3B8] flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {notice.date}
                        </span>
                      </div>

                      <h3 className="text-sm md:text-md font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-[#F8FAFC] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent-cyan group-hover:to-white transition-colors duration-300">
                        {notice.title}
                      </h3>

                      <p className="text-xs text-text-secondary line-clamp-2 md:max-w-xl">
                        {notice.content}
                      </p>
                    </div>

                    {/* Arrow Button indicator */}
                    <div className="shrink-0 flex items-center gap-2 self-end md:self-auto">
                      <span className="text-3xs font-semibold tracking-widest text-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity uppercase font-poppins">
                        View Details
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 group-hover:border-accent-cyan/50 group-hover:bg-[#38BDF8]/10 flex items-center justify-center transition-all">
                        <ChevronRight className="w-4 h-4 text-text-secondary group-hover:text-accent-cyan" />
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="glass-panel p-16 rounded-2xl text-center text-text-secondary border-dashed border-white/10 max-w-lg mx-auto">
                  <BellRing className="w-10 h-10 text-[#576F93]/50 mx-auto mb-4" />
                  <p className="font-display font-semibold text-white mb-1">No Announcements Found</p>
                  <p className="text-xs">Try adjusting your filters or query to explore other schedules.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

      {/* Notice Detail Reader Dialog */}
      <AnimatePresence>
        {selectedNotice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-[#0E1526] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative"
            >
              {/* Corner Header decoration */}
              <div className="h-2.5 bg-gradient-to-r from-accent-cyan via-indigo-500 to-accent-purple" />
              
              {/* Close controls */}
              <button
                onClick={() => setSelectedNotice(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-accent-cyan transition-all cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2.5 py-0.5 text-3xs font-mono bg-[#0B1120] border border-white/10 rounded-md text-[#38BDF8] uppercase tracking-wider">
                    {selectedNotice.category}
                  </span>
                  
                  <span className="text-3xs text-text-secondary flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Published: {selectedNotice.date}
                  </span>
                </div>

                <h3 className="text-lg md:text-xl font-bold font-display text-[#F8FAFC] tracking-tight leading-snug mb-4">
                  {selectedNotice.title}
                </h3>

                <p className="text-xs md:text-sm text-[#94A3B8] leading-relaxed whitespace-pre-line bg-black/25 p-5 rounded-xl border border-white/5">
                  {selectedNotice.content}
                </p>

                {/* Specific CTE if relevant to Admission actions */}
                {selectedNotice.category === "admission" && (
                  <div className="mt-6 p-4 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">Admissions are currently active</p>
                      <p className="text-3xs text-text-secondary">Register your interest instantly via our portal</p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedNotice(null);
                        onOpenAdmissions();
                      }}
                      className="px-4 py-2 rounded-lg bg-[#38BDF8] text-[#0B1120] font-bold text-3xs uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
                    >
                      Apply Now <ArrowUpRight className="w-3 h-3 text-[#0B1120] inline-block -mt-0.5 ml-0.5" />
                    </button>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
                  <button
                    onClick={() => setSelectedNotice(null)}
                    className="px-5 py-2.5 bg-white/5 hover:bg-white/15 rounded-lg text-white/80 font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Close Announcements Reader
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
