"use client";

import { motion } from "framer-motion";

/**
 * Story section matching More Nutrition layout exactly:
 * - Continues from the curved green arc
 * - "You deserve the best. You deserve More: Iced Matcha Latte." centered text
 * - Adapted for NUPY: "Vous méritez le meilleur. Vous méritez NUPY: Makhana Premium."
 * - Light background, elegant serif & sans-serif mix
 */
export default function MoreStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #C1D4B6 0%, #f2f4ef 35%)",
      }}
    >
      {/* Centered text block */}
      <div className="container mx-auto px-6 py-24 md:py-32 lg:py-40 flex flex-col items-center text-center">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="font-sans font-black text-[#1e441d] leading-[0.95] tracking-tight uppercase"
            style={{ fontSize: "clamp(32px, 5.5vw, 70px)" }}
          >
            100% Real Matcha.
            <br />
            Zero{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8FB781, #6BB83A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Compromises.
            </span>
          </h2>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          className="mt-10 md:mt-14 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="w-px h-12 bg-foreground/15" />
          <svg className="w-5 h-5 text-foreground/25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </div>

      {/* ─── USP Badges Row ─── */}
      <motion.div
        className="relative z-10 pb-16 md:pb-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {[
              { icon: "🍃", label: "Premium Matcha" },
              { icon: "💪", label: "High Protein" },
              { icon: "🌿", label: "100% Vegan" },
              { icon: "✨", label: "No Added Sugar" },
              { icon: "❤️", label: "Health Focused" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="flex flex-col items-center gap-2 px-6 py-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/60 shadow-sm hover:shadow-md transition-all duration-300 min-w-[100px]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                <span className="text-xl md:text-2xl">{item.icon}</span>
                <span className="text-[10px] md:text-xs font-bold tracking-[0.15em] uppercase text-foreground/70">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
