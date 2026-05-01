"use client";

import { motion } from "framer-motion";
import heroProduct from "@/assets/hero-product.png";

/**
 * Replicates More Nutrition "Don't just crave It. Get It." CTA section.
 * Heavy bold sans-serif typography, dark green, product + CTA buttons + payment icons.
 */
export default function MoreCTA() {
  return (
    <section
      className="relative py-20 md:py-28 lg:py-36 overflow-hidden bg-[#1e441d]"
    >
      {/* Massive background text */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-sans font-black leading-none tracking-tight uppercase translate-y-[35%]"
          style={{
            fontSize: "clamp(150px, 30vw, 500px)",
            color: "rgba(255,255,255,0.02)",
          }}
        >
          NUPY
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Product Image */}
          <motion.div
            className="relative mb-8 md:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 rounded-full bg-accent/8 blur-3xl" />
            <motion.img
              src={heroProduct.src}
              alt="NUPY Matcha"
              className="relative z-10 w-36 sm:w-44 md:w-52 lg:w-60 h-auto drop-shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Massive CTA headline */}
          <motion.h2
            className="font-sans font-black leading-[0.9] tracking-tight uppercase text-white mb-6"
            style={{ fontSize: "clamp(32px, 7vw, 100px)" }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block">Don't just crave it.</span>
            <span
              className="block italic"
              style={{
                background: "linear-gradient(135deg, #8FB781, #C1D4B6, #8FB781)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Get It.
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-xs sm:text-sm text-white/35 max-w-md mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Matcha meets Protein. The premium super-drink that revolutionizes healthy energy.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <motion.a
              href="#products"
              className="group relative px-8 py-4 rounded-full font-black text-xs uppercase tracking-[0.15em] text-white overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #8FB781, #6BB83A)",
                boxShadow: "0 10px 40px -10px rgba(143,183,129,0.4)",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">All Products</span>
            </motion.a>
            <motion.a
              href="#contact"
              className="px-8 py-4 rounded-full font-bold text-xs uppercase tracking-[0.15em] text-white/50 border border-white/12 hover:border-white/25 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Samples & Packs
            </motion.a>
          </motion.div>

          {/* Payment icons */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {["VISA", "MC", "AMEX", "PayPal", "Apple Pay"].map((card) => (
              <div
                key={card}
                className="px-3 py-1.5 rounded bg-white/5 border border-white/8 text-[8px] sm:text-[9px] font-bold tracking-wider text-white/25 uppercase"
              >
                {card}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
