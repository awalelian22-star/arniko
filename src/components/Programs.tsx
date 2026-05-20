import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Beaker, Cpu, Briefcase, GraduationCap, Clock, Award, ChevronRight, Check, X, Calendar } from "lucide-react";
import { Program } from "../types";
import { PROGRAMS } from "../data";

const iconMap: Record<string, React.ComponentType<any>> = {
  Beaker: Beaker,
  Cpu: Cpu,
  Briefcase: Briefcase,
  GraduationCap: GraduationCap,
};

interface ProgramsProps {
  onSelectProgram: (programName: string) => void;
  items?: Program[];
}

export default function Programs({ onSelectProgram, items }: ProgramsProps) {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const activePrograms = items && items.length > 0 ? items : PROGRAMS;

  return (
    <section id="programs" className="relative py-24 bg-[#0B1120] overflow-hidden">
      {/* Decorative Blur Ambient Sphere */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold font-poppins tracking-[0.25em] uppercase text-accent-cyan"
          >
            Curriculum Path
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F8FAFC] mt-2"
          >
            Academic Fields of Specialization
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-sm"
          >
            Choose from highly specialized academic tracks engineered to prepare you for Ivy Leagues, elite engineering institutions, and modern techno-industrial spaces.
          </motion.p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activePrograms.map((prog, index) => {
            const IconComponent = iconMap[prog.icon] || GraduationCap;
            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between h-full group shadow-lg border-white/[0.04]"
              >
                {/* Visual Header Image with overlays */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Neon Hue Layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/40 to-transparent" />
                  
                  {/* Floating Program Type Pill */}
                  <span className="absolute top-4 left-4 bg-[#0B1120]/95 backdrop-blur-md border border-white/10 text-3xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full text-[#38BDF8]">
                    {prog.type}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-grow">
                  {/* Icon + Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#38BDF8]/40 transition-colors">
                      <IconComponent className="w-5 h-5 text-[#38BDF8] group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-[#F8FAFC]">
                      {prog.title}
                    </h3>
                  </div>

                  <p className="text-xs text-text-secondary leading-relaxed mb-6 line-clamp-3">
                    {prog.description}
                  </p>

                  {/* Criteria Info Pills */}
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    <div className="flex items-center gap-2 text-2xs text-[#94A3B8]">
                      <Clock className="w-3.5 h-3.5 text-accent-cyan" />
                      <span>Duration: {prog.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-2xs text-[#94A3B8]">
                      <Award className="w-3.5 h-3.5 text-accent-purple" />
                      <span className="truncate">GPA Criteria: {prog.eligibility}</span>
                    </div>
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => setSelectedProgram(prog)}
                    className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#38BDF8] border border-white/10 hover:border-transparent text-[#F8FAFC] hover:text-[#0B1120] text-2xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    Curriculum Details
                    <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#0B1120] group-hover:translate-x-0.5 transition-all" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modern Glassmorphic Detail Dialog Backdrop */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-[#0E1526] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/45 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:text-[#38BDF8] hover:border-[#38BDF8] transition-all cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Column: Image Area */}
              <div className="w-full md:w-5/12 h-44 md:h-auto relative">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0E1526] via-transparent to-transparent md:to-transparent" />
                
                <div className="absolute bottom-4 left-4">
                  <span className="px-2.5 py-1 rounded-full bg-accent-cyan/25 border border-accent-cyan/40 text-[#38BDF8] text-3xs font-semibold uppercase tracking-wider">
                    {selectedProgram.type}
                  </span>
                </div>
              </div>

              {/* Right Column: Full content context */}
              <div className="w-full md:w-7/12 p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-display text-[#F8FAFC] tracking-tight mb-2">
                    {selectedProgram.title}
                  </h3>
                  
                  <div className="flex gap-4 mb-5 text-2xs text-[#94A3B8]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-accent-cyan" /> {selectedProgram.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-accent-purple" /> {selectedProgram.eligibility}
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                    {selectedProgram.description}
                  </p>

                  <h4 className="text-2xs font-bold uppercase tracking-wider text-accent-cyan mb-3 font-poppins">
                    Program Milestones & Focus
                  </h4>

                  <ul className="space-y-3">
                    {selectedProgram.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-text-secondary">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex gap-3">
                  <button
                    onClick={() => {
                      onSelectProgram(selectedProgram.title);
                      setSelectedProgram(null);
                    }}
                    className="flex-grow py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-[#F8FAFC] font-bold text-xs uppercase tracking-wider hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all cursor-pointer"
                  >
                    Apply for this Program
                  </button>
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className="px-5 py-3 rounded-lg border border-white/10 hover:border-white/25 text-white/70 text-xs font-semibold uppercase tracking-wider transition-all hover:bg-white/5 cursor-pointer"
                  >
                    Back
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
