import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1120] px-4"
      >
        {/* Glow Layer */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full blur-[100px] opacity-20 animate-glow-pulse" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
          {/* Glowing College Emblem Mock-up */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-cyan via-indigo-900 to-accent-purple p-[1.5px] shadow-[0_0_30px_rgba(56,189,248,0.3)] mb-6 flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[14px] bg-[#0E1526] flex items-center justify-center">
              <GraduationCap className="w-10 h-10 text-accent-cyan" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="text-2xl md:text-3xl font-bold font-display tracking-tight text-[#F8FAFC]"
          >
            ARNIKO <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">FOUNDATION</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.4 }}
            className="text-xs text-text-secondary tracking-[0.2em] uppercase mt-2 font-poppins"
          >
            Empowering Future Innovators
          </motion.p>

          {/* Progress Bar Container */}
          <div className="w-full bg-gray-950 h-[3px] rounded-full overflow-hidden mt-12 relative border border-white/5">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-accent-cyan to-accent-purple shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            />
          </div>

          <div className="flex justify-between w-full mt-3 text-2xs text-text-secondary font-mono tracking-wider">
            <span>PREPARING COGNITIVE MODULES...</span>
            <span className="text-accent-cyan">{progress}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
