import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY } from "../data";
import { GalleryItem } from "../types";
import { ZoomIn, X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

interface GalleryProps {
  items?: GalleryItem[];
}

export default function Gallery({ items }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "campus" | "academic" | "activity" | "event">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterTabs = [
    { value: "all", label: "Show All" },
    { value: "campus", label: "Campus" },
    { value: "academic", label: "Academic Labs" },
    { value: "activity", label: "Activities" },
    { value: "event", label: "Events" },
  ];

  const activeGallery = items && items.length > 0 ? items : GALLERY;

  const filteredItems = activeGallery.filter(
    (item) => activeFilter === "all" || item.category === activeFilter
  );

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <section id="gallery" className="relative py-24 bg-[#0B1120] overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold font-poppins tracking-[0.25em] uppercase text-accent-cyan"
          >
            Visual Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F8FAFC] mt-2"
          >
            Campus Life Gallery
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            className="text-text-secondary mt-3 text-xs md:text-sm"
          >
            Catch a glimpse of our state-of-the-art labs, design seminars, sports competitions, and general daily operations.
          </motion.p>
        </div>

        {/* Categories Tab selectors */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer focus:outline-none ${
                activeFilter === tab.value
                  ? "bg-gradient-to-r from-accent-cyan to-accent-purple text-white shadow-lg shadow-accent-cyan/15"
                  : "bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-[#F8FAFC] border border-white/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Bento/Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxIndex(index)}
                className="group relative h-72 rounded-2xl overflow-hidden glass-panel border-white/[0.04] cursor-pointer shadow-lg"
              >
                {/* Photo image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Glassy overlay backdrop on hover */}
                <div className="absolute inset-0 bg-[#0B1120]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                {/* Floating Category Icon Tag */}
                <span className="absolute top-4 left-4 bg-[#0B1120]/90 border border-white/10 px-2.5 py-1 rounded-md text-3xs font-mono tracking-wider text-[#38BDF8] uppercase">
                  {item.category}
                </span>

                {/* Hover zoom magnifying indicator */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0E1526]/80 text-white/70 border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 flex items-center justify-center hover:text-accent-cyan hover:border-accent-cyan/40">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Descriptive hover information */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                  <h4 className="font-display font-semibold text-[#F8FAFC] text-sm mb-1.5 uppercase tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-3xs text-[#94A3B8] leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Dynamic full scale immersive Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#0B1120]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-12 select-none"
          >
            {/* Header controls inside the lightbox */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white/50 z-10">
              <span className="text-3xs font-mono tracking-widest text-text-secondary uppercase flex items-center gap-1">
                <ImageIcon className="w-4 h-4 text-accent-cyan" /> Campus Gallery Focus Box ({(lightboxIndex ?? 0) + 1} / {filteredItems.length})
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white hover:text-accent-cyan transition-colors cursor-pointer"
                aria-label="Close box"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Left controller */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white hover:text-accent-cyan transition-colors z-10 cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Center Area: Photo Frame */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[70vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black"
            >
              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="w-auto h-auto max-w-full max-h-[70vh] object-contain mx-auto"
              />
            </div>

            {/* Bottom details card */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="mt-6 text-center max-w-xl z-10"
            >
              <span className="px-2 py-0.5 roundedbg bg-[#38BDF8]/15 border border-[#38BDF8]/35 text-[#38BDF8] text-3xs font-semibold tracking-wider uppercase font-poppins">
                {filteredItems[lightboxIndex].category}
              </span>
              <h3 className="font-display font-bold text-[#F8FAFC] text-lg md:text-xl mt-3 mb-2 tracking-tight">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                {filteredItems[lightboxIndex].description}
              </p>
            </div>

            {/* Right controller */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white hover:text-accent-cyan transition-colors z-10 cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
