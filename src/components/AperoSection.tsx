"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";
import aperoLifestyle from "@/assets/apero-lifestyle.jpg";

export default function AperoSection() {
  const { t } = useLanguage();
  const ref = useScrollReveal();

  return (
    <section
      id="apero"
      ref={ref}
      className="relative py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden text-primary-foreground"
      style={{
        background: "linear-gradient(170deg, hsl(153 37% 17%) 0%, hsl(153 40% 13%) 100%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 sm:-top-40 sm:-right-40 w-60 h-60 sm:w-80 sm:h-80 rounded-full border border-primary-foreground/5" />
      <div className="absolute -bottom-16 -left-16 sm:-bottom-20 sm:-left-20 w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-primary-foreground/5" />

      {/* Warm glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(43 50% 54% / 0.04), transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            className="reveal"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
              <img
                src={aperoLifestyle.src}
                alt="French apéritif setting"
                className="w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] object-cover"
                loading="lazy"
                width={1920}
                height={1080}
              />
              <div className="absolute inset-0 bg-primary/10" />

              {/* Floating lifestyle tags */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 flex flex-wrap gap-2">
                {["🍷 Vin", "🧀 Fromage", "🌿 NUPY"].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[9px] sm:text-[10px] font-bold tracking-wider uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <div className="space-y-5 sm:space-y-6 md:space-y-8">
            <span className="reveal text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-gold-light">
              {t("apero.tag")}
            </span>
            <h2 className="reveal reveal-delay-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight whitespace-pre-line">
              {t("apero.title")}
            </h2>
            <p className="reveal reveal-delay-2 text-sm sm:text-base md:text-lg opacity-70 leading-relaxed">
              {t("apero.p1")}
            </p>
            <p className="reveal reveal-delay-3 text-sm sm:text-base md:text-lg opacity-70 leading-relaxed">
              {t("apero.p2")}
            </p>

            {/* Quote */}
            <div className="reveal reveal-delay-4 border-l-2 border-gold-light/40 pl-4 sm:pl-6 py-2">
              <p className="text-sm sm:text-base md:text-lg font-serif italic opacity-80">
                &ldquo;Le makhana est le nouveau compagnon parfait de l&apos;apéro français.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
