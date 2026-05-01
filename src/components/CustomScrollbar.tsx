"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sections = [
  { id: "hero", label: "Home" },
  { id: "story", label: "Story" },
  { id: "features", label: "Features" },
  { id: "clean", label: "Clean" },
  { id: "compare", label: "Compare" },
  { id: "reviews", label: "Reviews" },
  { id: "products", label: "Flavors" },
  { id: "contact", label: "Contact" },
];

export default function CustomScrollbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [hoveredDot, setHoveredDot] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    setScrollProgress(progress);

    // Determine active section
    let currentActive = 0;
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i].id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4) {
          currentActive = i;
          break;
        }
      }
    }
    setActiveSection(currentActive);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Show scrollbar after initial load
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, [handleScroll]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      className="fixed right-3 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-[998] hidden md:flex flex-col items-center"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 30 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Track line */}
      <div className="relative flex flex-col items-center gap-0">
        {/* Background rail */}
        <div className="absolute top-0 bottom-0 w-[2px] bg-foreground/10 rounded-full" />

        {/* Active progress bar */}
        <motion.div
          className="absolute top-0 w-[2px] rounded-full"
          style={{
            background: "linear-gradient(180deg, #8FB781, #C1D4B6)",
            boxShadow: "0 0 10px rgba(143,183,129,0.4)",
          }}
          animate={{
            height: `${scrollProgress * 100}%`,
          }}
          transition={{ duration: 0.1, ease: "linear" }}
        />

        {/* Section dots */}
        <div className="relative flex flex-col items-center" style={{ gap: "18px" }}>
          {sections.map((section, i) => {
            const isActive = i === activeSection;
            const isPast = i < activeSection;
            return (
              <div key={section.id} className="relative flex items-center">
                {/* Label tooltip */}
                <AnimatePresence>
                  {hoveredDot === i && (
                    <motion.div
                      initial={{ opacity: 0, x: 10, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 10, scale: 0.8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-6 whitespace-nowrap px-3 py-1.5 rounded-full text-[10px] font-semibold tracking-wider uppercase"
                      style={{
                        background: "#1e441d",
                        color: "#fff",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                      }}
                    >
                      {section.label}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Dot */}
                <motion.button
                  onClick={() => scrollToSection(section.id)}
                  onMouseEnter={() => setHoveredDot(i)}
                  onMouseLeave={() => setHoveredDot(null)}
                  className="relative flex items-center justify-center"
                  style={{ width: 16, height: 16 }}
                  whileHover={{ scale: 1.5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {/* Outer ring for active */}
                  {isActive && (
                    <motion.div
                      className="absolute rounded-full border-2"
                      style={{
                        width: 14,
                        height: 14,
                        borderColor: "#8FB781",
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  {/* Inner dot */}
                  <motion.div
                    className="rounded-full"
                    animate={{
                      width: isActive ? 6 : 4,
                      height: isActive ? 6 : 4,
                      backgroundColor: isActive
                        ? "#8FB781"
                        : isPast
                        ? "#8FB781"
                        : "rgba(30, 68, 29, 0.25)",
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
