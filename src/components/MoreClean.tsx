"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import heroProduct from "@/assets/hero-product.png";

/**
 * "Clean. Sain. Goodness." Section
 * Dark green with nutrition stat badges + product + tag pills
 */

const stats = [
  { icon: "💪", value: "20g", label: "PROTEIN" },
  { icon: "⚡", value: "85mg", label: "CAFFEINE" },
  { icon: "❤️", value: "1.2g", label: "FAT" },
  { icon: "✨", value: "0g", label: "ADDED SUGAR" },
  { icon: "🍃", value: "100%", label: "NATURAL" },
  { icon: "🌿", value: "0g", label: "GLUTEN" },
];

const tags = ["Gluten Free", "Vegan", "Sustained Energy", "Low Fat", "No Added Sugar"];

export default function MoreClean() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      id="clean"
      ref={sectionRef}
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #163515 0%, #102910 100%)",
      }}
    >
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="font-sans font-black uppercase text-white leading-[0.92] tracking-tight"
            style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
          >
            Clean. Pure.{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, #8FB781, #C1D4B6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Goodness.
            </span>
          </h2>
        </motion.div>

        {/* Content layout: Product left, Stats right */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 max-w-6xl mx-auto">
          {/* Product */}
          <motion.div
            className="relative flex-shrink-0"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            {/* Decorative circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 rounded-full border border-white/8 pointer-events-none" />
            <motion.img
              src={heroProduct.src}
              alt="NUPY Makhana"
              className="relative z-10 w-44 md:w-56 lg:w-64 h-auto drop-shadow-[0_15px_40px_rgba(0,0,0,0.3)]"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Stats grid */}
          <div className="flex-1 grid grid-cols-3 gap-3 md:gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex flex-col items-center gap-2 p-4 md:p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/8 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <span className="text-lg md:text-xl">{stat.icon}</span>
                <span
                  className="text-lg md:text-xl font-black"
                  style={{
                    background: "linear-gradient(135deg, #8FB781, #C1D4B6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.value}
                </span>
                <span className="text-[8px] md:text-[9px] font-bold tracking-[0.2em] uppercase text-white/30 text-center">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tag pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mt-12 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 rounded-full text-[10px] md:text-xs font-bold tracking-wider uppercase text-white/40 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
