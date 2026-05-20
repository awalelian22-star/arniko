import { motion } from "motion/react";
import { Cpu, Users, Award, Flame, CheckCircle2 } from "lucide-react";

interface AboutProps {
  config?: {
    aboutText: string;
    image1: string;
  };
}

export default function About({ config }: AboutProps) {
  const pillars = [
    {
      icon: Cpu,
      title: "State-of-the-Art Labs",
      description: "Fully digital computer matrices, physics laboratories, and interactive science halls for rigorous research.",
      color: "text-accent-cyanCircle",
      glowBg: "rgba(56, 189, 248, 0.15)",
    },
    {
      icon: Users,
      title: "Mentorship-Led",
      description: "Drawn from international universities, our instructors bring theoretical depth combined with specialized guidance.",
      color: "text-accent-purpleSquare",
      glowBg: "rgba(139, 92, 246, 0.15)",
    },
    {
      icon: Flame,
      title: "Leadership Focus",
      description: "Our core foundation structures hackathons, business plan pitches, public speaking, and student clubs.",
      color: "text-[#F59E0B]",
      glowBg: "rgba(245, 158, 11, 0.15)",
    },
    {
      icon: Award,
      title: "Global Placements",
      description: "Over 90% placement rates in competitive medical, engineering, and digital programs around the globe.",
      color: "text-emerald-500",
      glowBg: "rgba(16, 185, 129, 0.15)",
    },
  ];

  const valueBulletPoints = [
    "Holistic development blending technologies, science, and corporate models.",
    "Specialized focus on nationwide Competitive Exam Preparations (IOE/IOM).",
    "Generous performance-based and inclusive financial support scholarships.",
    "Direct linkages with industrial incubation hubs and corporate networks."
  ];

  const activeAboutText = config?.aboutText || "Arniko International Academy and Arniko Foundation stand as benchmarks for higher education. We don't simply focus on classroom marks; we nurture the visual synthesis of science, modern programming, and robust financial administration.";

  return (
    <section id="about" className="relative py-24 bg-[#0B1120] overflow-hidden">
      {/* Absolute Decorative Glow Mesh */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-accent-cyan/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold font-poppins tracking-[0.25em] uppercase text-accent-cyan"
          >
            Academic Foundation
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F8FAFC] mt-2"
          >
            Architecting Minds. <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">
              Empowering Future Careers.
            </span>
          </motion.h2>
        </div>

        {/* Content Elements Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Glassmorphism Card Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 h-full flex flex-col justify-between"
          >
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between h-full group border-white/[0.06] shadow-xl">
              {/* Card Corner Accents */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-accent-cyan/10 to-transparent blur-lg rounded-full" />
              
              <div>
                <h3 className="text-xl md:text-2xl font-semibold font-display text-[#F8FAFC] mb-4">
                  Legacy of Academic Leadership
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {activeAboutText}
                </p>
                
                {/* Micro List */}
                <div className="space-y-4">
                  {valueBulletPoints.map((bullet, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5">
                        <CheckCircle2 className="w-5 h-5 text-accent-cyan shrink-0" />
                      </div>
                      <span className="text-xs md:text-sm text-text-secondary leading-relaxed">
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Founder Signature Area */}
              <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-[#F8FAFC] font-poppins">Prof. Dr. Rajendra Pal</h4>
                  <p className="text-3xs text-text-secondary tracking-widest uppercase mt-0.5">Executive Principal & Founder</p>
                </div>
                <div className="text-3xl font-serif text-white/10 select-none">
                  Arniko Foundation
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Key Pillars Quad-Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => {
              const IconComp = pillar.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="glass-panel glass-panel-hover p-8 rounded-2xl relative overflow-hidden group shadow-md"
                >
                  {/* Glowing card border gradient */}
                  <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-accent-cyan to-accent-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Soft Background Radial Light */}
                  <div 
                    className="absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl transition-all duration-300" 
                    style={{ backgroundColor: pillar.glowBg }}
                  />

                  {/* Icon Wrapper */}
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:border-accent-cyan/30 group-hover:bg-gradient-to-br group-hover:from-accent-cyan/10 group-hover:to-transparent transition-all duration-300">
                    <IconComp className="w-6 h-6 text-[#38BDF8]" />
                  </div>

                  {/* Pillar Title */}
                  <h4 className="font-display font-semibold text-[#F8FAFC] text-md mb-2 group-hover:text-accent-cyan transition-colors">
                    {pillar.title}
                  </h4>

                  {/* Description */}
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
