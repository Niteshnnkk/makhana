"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import heroProduct from "@/assets/hero-product.png";

/**
 * Features section — "Makhana, comme vous l'aimez."
 * Split layout: light top → dark green bottom
 * Interactive feature cards with selector buttons (More Nutrition style)
 */

const features = [
  {
    id: "taste",
    icon: "🍵",
    iconColor: "#8FB781",
    title: "More Taste",
    stat: "20g",
    statLabel: "PROTEIN",
    description:
      "The best matcha experience. Creamy and delicious. 20g of protein per serving, for your ultimate healthy drink.",
  },
  {
    id: "energy",
    icon: "🍃",
    iconColor: "#6BB83A",
    title: "More Energy",
    stat: "85mg",
    statLabel: "CAFFEINE",
    description:
      "Provides a smooth, sustained energy boost without the crash. Perfect for starting your day right.",
  },
  {
    id: "health",
    icon: "✨",
    iconColor: "#C1D4B6",
    title: "Zero Compromise",
    stat: "95%",
    statLabel: "LESS SUGAR",
    description:
      "Enjoy the pure taste of premium matcha with 95% less sugar than conventional lattes.",
  },
];

export default function MoreFeatures() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const active = features[activeIdx];

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative overflow-hidden"
    >
      {/* Light top section */}
      <div
        className="relative py-14 md:py-20"
        style={{
          background: "linear-gradient(180deg, #f2f4ef 0%, #e8ebe4 100%)",
        }}
      >
        <div className="container mx-auto px-6">
          {/* Section header */}
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-sans font-black uppercase text-foreground leading-[0.92] tracking-tight"
              style={{ fontSize: "clamp(32px, 5.5vw, 72px)" }}
            >
              <span className="text-[#1e441d]">Matcha, just</span>
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #8FB781, #6BB83A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                the way you like it.
              </span>
            </h2>
            <p className="mt-3 text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-foreground/40">
              What's your flavor?
            </p>
          </motion.div>

          {/* Feature selectors */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-10 md:mb-14"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {features.map((feat, i) => (
              <motion.button
                key={feat.id}
                onClick={() => setActiveIdx(i)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-wider uppercase border transition-all duration-300 ${
                  i === activeIdx
                    ? "bg-white border-foreground/20 text-foreground shadow-md"
                    : "bg-white/50 border-white/60 text-foreground/50 hover:bg-white/70 hover:text-foreground/70"
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="text-base">{feat.icon}</span>
                {feat.title}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Dark bottom section */}
      <div
        className="relative py-16 md:py-24"
        style={{
          background: "linear-gradient(180deg, #1e441d 0%, #163515 100%)",
        }}
      >
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 max-w-6xl mx-auto">
            {/* LEFT: Large circular card with stat */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="flex-1 flex justify-center"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-white/5 border border-white/10 flex flex-col items-center justify-center">
                  {/* Glow */}
                  <div
                    className="absolute inset-0 rounded-full blur-[60px] opacity-15"
                    style={{ background: active.iconColor }}
                  />
                  {/* Icon */}
                  <span className="text-3xl md:text-4xl mb-3 relative z-10">{active.icon}</span>
                  {/* Big stat */}
                  <span
                    className="text-5xl md:text-6xl lg:text-7xl font-black relative z-10"
                    style={{
                      background: "linear-gradient(135deg, #8FB781, #C1D4B6)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {active.stat}
                  </span>
                  {/* Label */}
                  <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-white/40 mt-1 relative z-10">
                    {active.statLabel}
                  </span>
                  {/* Description */}
                  <p className="text-[10px] md:text-xs text-white/30 text-center mt-4 px-8 leading-relaxed relative z-10 max-w-[260px]">
                    {active.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* RIGHT: Feature list cards */}
            <div className="flex-1 flex flex-col gap-3 max-w-md">
              {features.map((feat, i) => (
                <motion.button
                  key={feat.id}
                  onClick={() => setActiveIdx(i)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all duration-300 ${
                    i === activeIdx
                      ? "bg-white/10 border border-white/15"
                      : "bg-white/3 border border-transparent hover:bg-white/5"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <span className="text-xl">{feat.icon}</span>
                  <div>
                    <p className={`text-sm font-bold ${i === activeIdx ? "text-white" : "text-white/50"}`}>
                      {feat.title}
                    </p>
                    <p
                      className="text-[10px] font-bold tracking-[0.15em] uppercase"
                      style={{ color: i === activeIdx ? active.iconColor : "rgba(255,255,255,0.25)" }}
                    >
                      {feat.stat} {feat.statLabel}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Product floating in background */}
        <motion.div
          className="absolute bottom-0 left-[5%] z-5 opacity-20 hidden lg:block pointer-events-none"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <img
            src={heroProduct.src}
            alt=""
            className="w-48 h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
