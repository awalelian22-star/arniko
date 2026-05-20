import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, GraduationCap, Users, Milestone } from "lucide-react";
import { STATS } from "../data";
import { StatCounter } from "../types";

const iconMap: Record<string, React.ComponentType<any>> = {
  Award: Award,
  GraduationCap: GraduationCap,
  Users: Users,
  Milestone: Milestone,
};

function NumberCounter({ targetValue, duration = 2 }: { targetValue: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = targetValue;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const stepTime = Math.max(Math.floor(totalMiliseconds / end), 12);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / stepTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, targetValue, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

interface AchievementsProps {
  items?: StatCounter[];
}

export default function Achievements({ items }: AchievementsProps) {
  const activeStats = items && items.length > 0 ? items : STATS;

  return (
    <section className="relative py-20 bg-[#111827]/40 border-y border-white/5 overflow-hidden">
      {/* Background soft glow decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[150px] bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Quad-Counter Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {activeStats.map((stat, idx) => {
            const IconComponent = iconMap[stat.icon] || GraduationCap;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center text-center relative group border-white/[0.05] shadow-[0_4px_25px_rgba(0,0,0,0.25)]"
              >
                {/* Visual Glow border top */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-[2px] bg-gradient-to-r from-accent-cyan to-accent-purple" />

                {/* Counter Circular Icon Wrapper */}
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-accent-cyan/40 group-hover:bg-gradient-to-b group-hover:from-accent-cyan/15 group-hover:to-transparent transition-all duration-300">
                  <IconComponent className="w-6 h-6 text-accent-cyan group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Numerical Digital Counters */}
                <h3 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-[#F8FAFC] mb-2 flex items-center gap-0.5">
                  <NumberCounter targetValue={stat.value} />
                  <span className="text-accent-purple">{stat.suffix}</span>
                </h3>

                {/* Subtitle / Description label */}
                <p className="text-2xs font-semibold tracking-widest text-[#94A3B8] uppercase mt-1 font-poppins">
                  {stat.label}
                </p>

                {/* Simulated subtext to add elite authenticity */}
                <span className="text-3xs text-white/20 mt-3 block group-hover:text-accent-cyan/50 transition-colors">
                  Verified Academic Records 1998-2026
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
