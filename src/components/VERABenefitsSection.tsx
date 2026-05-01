"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";
import heroProduct from "@/assets/hero-product.png";

const benefits = [
  {
    icon: "🌾",
    titleKey: "benefits.card1.title",
    descKey: "benefits.card1.desc",
    gradient: "from-amber-500/10 to-orange-400/5",
    borderColor: "border-amber-500/20",
  },
  {
    icon: "💪",
    titleKey: "benefits.card2.title",
    descKey: "benefits.card2.desc",
    gradient: "from-emerald-500/10 to-green-400/5",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: "🍃",
    titleKey: "benefits.card3.title",
    descKey: "benefits.card3.desc",
    gradient: "from-teal-500/10 to-cyan-400/5",
    borderColor: "border-teal-500/20",
  },
  {
    icon: "✨",
    titleKey: "benefits.card4.title",
    descKey: "benefits.card4.desc",
    gradient: "from-violet-500/10 to-purple-400/5",
    borderColor: "border-violet-500/20",
  },
];

export default function BenefitsSection() {
  const { t } = useLanguage();
  const ref = useScrollReveal();

  return (
    <section
      id="benefits"
      ref={ref}
      className="relative py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden"
      style={{
        background: "linear-gradient(170deg, hsl(153 37% 14%) 0%, hsl(153 45% 10%) 100%)",
      }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(43 50% 54% / 0.05), transparent 70%)",
          }}
        />
        <motion.div
          className="absolute top-[10%] right-[5%] w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full border border-gold/5"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-[15%] left-[3%] w-24 h-24 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border border-cream/5"
          animate={{ rotate: -360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Left: Product visual */}
          <div className="reveal flex items-center justify-center order-2 lg:order-1">
            <div className="relative">
              {/* Orbit rings */}
              <motion.div
                className="absolute inset-[-30px] sm:inset-[-40px] md:inset-[-60px] rounded-full border border-gold/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-[-15px] sm:inset-[-20px] md:inset-[-30px] rounded-full border border-cream/8"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />

              {/* Glow */}
              <div
                className="absolute inset-[-20px] rounded-full animate-pulse-glow"
                style={{
                  background: "radial-gradient(circle, hsl(43 50% 54% / 0.1), transparent 60%)",
                }}
              />

              {/* Product */}
              <motion.img
                src={heroProduct.src}
                alt="NUPY Makhana"
                className="relative z-10 w-44 sm:w-52 md:w-64 lg:w-72 h-auto drop-shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
                width={600}
                height={800}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>

          {/* Right: Benefits cards */}
          <div className="space-y-5 sm:space-y-6 order-1 lg:order-2">
            {/* Section header */}
            <div className="mb-6 sm:mb-8">
              <span className="reveal text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-gold-light">
                {t("benefits.tag")}
              </span>
              <h2 className="reveal reveal-delay-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight text-cream mt-3 sm:mt-4 whitespace-pre-line">
                {t("benefits.title")}
              </h2>
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.titleKey}
                  className={`reveal reveal-delay-${i + 2} group relative p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border ${b.borderColor} bg-gradient-to-br ${b.gradient} backdrop-blur-sm cursor-pointer overflow-hidden`}
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-500 pointer-events-none rounded-2xl" />

                  <span className="text-2xl sm:text-3xl mb-2 sm:mb-3 block">{b.icon}</span>
                  <h3 className="font-serif font-bold text-sm sm:text-base text-cream mb-1 sm:mb-2">
                    {t(b.titleKey)}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-cream/60 leading-relaxed">
                    {t(b.descKey)}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
