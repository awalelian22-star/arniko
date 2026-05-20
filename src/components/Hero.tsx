import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Flame, Sparkles, ChevronRight } from "lucide-react";

interface HeroProps {
  onOpenAdmissions: () => void;
  onExplorePrograms: () => void;
  config?: {
    backgroundImage: string;
    mainHeading: string;
    subtitle: string;
    buttonText: string;
    animationsEnabled: boolean;
  };
}

export default function Hero({ onOpenAdmissions, onExplorePrograms, config }: HeroProps) {
  const [particles, setParticles] = useState<Array<{ id: number; left: number; top: number; size: number; duration: number; delay: number }>>([]);

  const activeBgImage = config?.backgroundImage || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2000";
  const activeHeading = config?.mainHeading || "Empowering Future Innovators";
  const activeSubtitle = config?.subtitle || "Arniko International Academy merges premium global curricula, scientific computing, state-of-the-art facilities, and leadership mentorship to design the leaders, creators, and tech pioneers of tomorrow.";
  const activeBtnText = config?.buttonText || "Admissions Portal";
  const activeParticlesEnabled = config?.animationsEnabled !== false;

  useEffect(() => {
    if (!activeParticlesEnabled) {
      setParticles([]);
      return;
    }
    // Generate soft floating particles deterministically
    const generated = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(generated);
  }, [activeParticlesEnabled]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[#0B1120] overflow-hidden pt-20"
    >
      {/* Cinematic Campus Background Image Container */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat transform scale-105"
          style={{
            backgroundImage: `url('${activeBgImage}')`,
          }}
        />
        {/* Dark Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/95 via-[#0B1120]/80 to-[#0B1120]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120] via-transparent to-[#0B1120]/90" />
      </div>

      {/* Floating Dynamic Neon Glow Accents */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent-cyan/15 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-purple/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow delay-1000" />

      {/* Floating Interactive Particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: "110%", x: `${p.left}%`, opacity: 0 }}
            animate={{
              y: "-10%",
              opacity: [0, 0.6, 0.6, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.id % 2 === 0 ? "#38BDF8" : "#8B5CF6",
              boxShadow: p.id % 2 === 0 ? "0 0 10px rgba(56,189,248,0.5)" : "0 0 10px rgba(139,92,246,0.5)",
            }}
          />
        ))}
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center">
        
        {/* Mini Trust Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.5)] backdrop-blur-md mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-accent-cyan animate-pulse" />
          <span className="text-[10px] md:text-2xs font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-[#A855F7] to-white font-poppins">
            Admissions open for Session 2026/27
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping ml-1" />
        </motion.div>

        {/* Major Academic Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold font-display tracking-tight text-[#F8FAFC] leading-[1.1] max-w-4xl"
        >
          {activeHeading.split(" ").slice(0, -1).join(" ")}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#8B5CF6] relative">
            {activeHeading.split(" ").slice(-1)[0]}
            {/* Soft underline glow */}
            <span className="absolute bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-accent-cyan to-accent-purple opacity-35 blur-[2px]" />
          </span>
        </motion.h1>

        {/* Educational Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-sm md:text-lg text-text-secondary max-w-2xl mt-6 leading-relaxed font-sans"
        >
          {activeSubtitle}
        </motion.p>

        {/* Dual Actions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-10 w-full max-w-md"
        >
          <button
            onClick={onOpenAdmissions}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-xs font-bold uppercase tracking-wider relative group overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(56,189,248,0.30)] hover:shadow-[0_0_30px_rgba(56,189,248,0.60)] cursor-pointer hover:scale-[1.04]"
          >
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {activeBtnText}
          </button>

          <button
            onClick={onExplorePrograms}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-accent-cyan/50 text-[#F8FAFC] hover:text-[#38BDF8] text-xs font-bold uppercase tracking-wider transition-all duration-300 backdrop-blur-sm cursor-pointer hover:bg-white-[2%] flex items-center justify-center gap-2 group hover:scale-[1.04]"
          >
            Explore Programs
            <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-accent-cyan group-hover:translate-x-1 transition-all" />
          </button>
        </motion.div>

        {/* Sponsor Banner area as asked (optional Sponsored Banner placeholder) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-24 hidden lg:flex items-center gap-8 px-6 py-2 rounded-lg bg-white-[1%] border border-white-[3%] text-3xs font-mono tracking-widest text-[#94A3B8] uppercase"
        >
          <span>Research Partner: CISCO SYSTEMS</span>
          <span className="h-4 w-px bg-white/10" />
          <span>Accredited: HIGHER EDUCATION COMMISSION</span>
          <span className="h-4 w-px bg-white/10" />
          <span>ESTD. 1998</span>
        </motion.div>

        {/* Smooth Scrolling Down Indicator */}
        <motion.button
          onClick={onExplorePrograms}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: [0.3, 0.8, 0.3], y: 0 }}
          transition={{
            opacity: { delay: 0.5, duration: 2, repeat: Infinity },
            y: { delay: 0.5, duration: 1.5, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute bottom-6 flex flex-col items-center gap-2 text-text-secondary hover:text-[#38BDF8] transition-colors focus:outline-none cursor-pointer group"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">Scroll to Discover</span>
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent-cyan/40">
            <ArrowDown className="w-4 h-4 text-text-secondary group-hover:text-accent-cyan" />
          </div>
        </motion.button>
      </div>
    </section>
  );
}
