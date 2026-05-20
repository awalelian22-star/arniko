import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Testimonial } from "../types";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

interface TestimonialsProps {
  items?: Testimonial[];
}

export default function Testimonials({ items }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeTestimonials = items && items.length > 0 ? items : TESTIMONIALS;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? activeTestimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === activeTestimonials.length - 1 ? 0 : prev + 1));
  };

  // Safe Index Bound Guard
  const safeIndex = currentIndex >= activeTestimonials.length ? 0 : currentIndex;
  const active = activeTestimonials[safeIndex] || TESTIMONIALS[0];

  return (
    <section id="testimonials" className="relative py-24 bg-[#111827]/40 border-y border-white/5 overflow-hidden">
      {/* Glow mesh backdrops */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[300px] h-[300px] bg-accent-purple/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold font-poppins tracking-[0.25em] uppercase text-accent-cyan"
          >
            Endorsements
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F8FAFC] mt-2"
          >
            Voice of the Arniko Community
          </motion.h2>
        </div>

        {/* Carousel Slider Card Container */}
        <div className="relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden shadow-2xl border-white/[0.04] text-center md:text-left flex flex-col md:flex-row items-center gap-8 md:gap-12"
            >
              {/* Background Big Quote Watermark */}
              <Quote className="absolute top-6 right-8 w-24 h-24 text-white/[0.02] pointer-events-none" />

              {/* Photo & Role Column */}
              <div className="shrink-0 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full p-[1.5px] bg-gradient-to-br from-accent-cyan to-accent-purple shadow-xl mb-4 overflow-hidden">
                  <img
                    src={active.image}
                    alt={active.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                
                <h4 className="font-display font-semibold text-white text-sm tracking-wide">
                  {active.name}
                </h4>
                
                <span className="text-3xs text-accent-cyan tracking-wider uppercase font-semibold font-poppins mt-1">
                  {active.role}
                </span>

                {active.program && (
                  <span className="text-4xs text-[#94A3B8] font-mono mt-0.5">
                    {active.program}
                  </span>
                )}
              </div>

              {/* Text Message Column */}
              <div className="flex-grow space-y-4">
                {/* Rating score stars */}
                <div className="flex items-center justify-center md:justify-start gap-1">
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Main Quote Content */}
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed italic">
                  "{active.content}"
                </p>

                {/* Custom feedback support line */}
                <span className="text-4xs text-white/30 tracking-widest uppercase block mt-3 font-mono">
                  Verified graduate feedback records
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Triggers */}
          <div className="flex justify-center md:justify-end gap-3 mt-8">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-[#0E1526] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-[#0E1526] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Circular Indicator Dots */}
          <div className="flex justify-center gap-1.5 mt-[-20px] md:mt-[-30px]">
            {activeTestimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  safeIndex === i ? "w-6 bg-[#38BDF8]" : "bg-white/20 select-none"
                }`}
                aria-label={`Go to slide ${i}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
