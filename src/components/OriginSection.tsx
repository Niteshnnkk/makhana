"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";
import originBihar from "@/assets/origin-bihar.jpg";

export default function OriginSection() {
  const { t } = useLanguage();
  const ref = useScrollReveal();

  return (
    <section id="origin" className="relative py-16 sm:py-20 md:py-28 lg:py-36 bg-secondary/30 overflow-hidden" ref={ref}>
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className="space-y-5 sm:space-y-6 md:space-y-8 order-2 lg:order-1">
            <span className="reveal text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-accent">
              {t("origin.tag")}
            </span>
            <h2 className="reveal reveal-delay-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight text-foreground whitespace-pre-line">
              {t("origin.title")}
            </h2>
            <p className="reveal reveal-delay-2 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              {t("origin.p1")}
            </p>
            <p className="reveal reveal-delay-3 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              {t("origin.p2")}
            </p>

            {/* Journey timeline */}
            <div className="reveal reveal-delay-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-0 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <span className="text-base sm:text-lg">🪷</span>
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-accent">Bihar, India</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Récolte artisanale</p>
                </div>
              </div>
              <div className="hidden sm:block flex-1 h-px bg-accent/20 mx-4" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <span className="text-base sm:text-lg">✈️</span>
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-accent">Export</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Qualité certifiée</p>
                </div>
              </div>
              <div className="hidden sm:block flex-1 h-px bg-accent/20 mx-4" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <span className="text-base sm:text-lg">🇫🇷</span>
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-accent">France</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Saveurs premium</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <motion.div
            className="reveal order-1 lg:order-2"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-premium">
              <img
                src={originBihar.src}
                alt="Lotus pond in Bihar, India"
                className="w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] object-cover"
                loading="lazy"
                width={1920}
                height={1080}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />

              {/* Overlay badge */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20">
                  <p className="text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase">
                    🌾 Depuis 2003 · Bihar, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
