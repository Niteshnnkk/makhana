"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/**
 * Comparison table section — Dark green background
 * "Voyez la Différence." header
 * Clean borderless table comparing NUPY vs standard snacks
 */

const comparisons = [
  { label: "Protein (per serving)", nupy: "20g", other: "1g" },
  { label: "Added Sugar", nupy: "0g", other: "15g" },
  { label: "Caffeine", nupy: "85mg", other: "45mg" },
  { label: "Fat", nupy: "1.2g", other: "6g" },
  { label: "Matcha Quality", nupy: "Ceremonial", other: "Culinary" },
  { label: "Calories", nupy: "95 kcal", other: "180 kcal" },
];

export default function MoreCompare() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      id="compare"
      ref={sectionRef}
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #102910 0%, #163515 100%)",
      }}
    >
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-sans font-black uppercase leading-none tracking-tight opacity-[0.03] text-white"
          style={{ fontSize: "clamp(100px, 18vw, 350px)" }}
        >
          NUTRITION
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-[#8FB781] block mb-3">
            More for you
          </span>
          <h2
            className="font-sans font-black uppercase leading-[0.92] tracking-tight"
            style={{ fontSize: "clamp(32px, 5.5vw, 72px)" }}
          >
            <span className="text-white">See the </span>
            <span
              style={{
                background: "linear-gradient(135deg, #8FB781, #C1D4B6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Difference.
            </span>
          </h2>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          {/* Table header */}
          <div className="flex items-center py-3 border-b border-white/10">
            <div className="flex-1 text-xs font-bold tracking-wider uppercase text-white/30" />
            <div className="w-28 md:w-36 text-center text-xs font-black tracking-wider uppercase text-[#8FB781]">
              NUPY
            </div>
            <div className="w-28 md:w-36 text-center text-xs font-bold tracking-wider uppercase text-white/25">
              Standard
            </div>
          </div>

          {/* Table rows */}
          {comparisons.map((row, i) => (
            <motion.div
              key={row.label}
              className="flex items-center py-4 border-b border-white/5 last:border-b-0 hover:bg-white/3 transition-colors duration-200"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
            >
              <div className="flex-1 text-xs sm:text-sm text-white/50 font-medium">
                {row.label}
              </div>
              <div className="w-28 md:w-36 text-center">
                <span
                  className="text-sm sm:text-base font-black"
                  style={{
                    background: "linear-gradient(135deg, #8FB781, #C1D4B6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {row.nupy}
                </span>
              </div>
              <div className="w-28 md:w-36 text-center text-xs sm:text-sm text-white/25 font-medium">
                {row.other}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
