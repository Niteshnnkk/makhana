"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import heroProduct from "@/assets/hero-product.png";

const benefits = [
  { key: "about.benefit1", icon: "🌾" },
  { key: "about.benefit2", icon: "💪" },
  { key: "about.benefit3", icon: "🍃" },
  { key: "about.benefit4", icon: "✨" },
];

const AboutSection = () => {
  const { t } = useLanguage();
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-background relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Product image space for global scroll product — hidden on mobile */}
          <div className="reveal relative hidden md:flex justify-center h-72 md:h-96">
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-accent/10 blur-3xl opacity-50" />
            </div>
          </div>

          {/* Text side */}
          <div className="space-y-5 sm:space-y-6 md:space-y-8">
            <div className="reveal">
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-accent">
                {t("about.tag")}
              </span>
            </div>
            <h2 className="reveal reveal-delay-1 text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-tight text-foreground whitespace-pre-line">
              {t("about.title")}
            </h2>
            <p className="reveal reveal-delay-2 text-base md:text-lg text-muted-foreground leading-relaxed">
              {t("about.p1")}
            </p>
            <p className="reveal reveal-delay-3 text-base md:text-lg text-muted-foreground leading-relaxed">
              {t("about.p2")}
            </p>

            {/* Benefits grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4">
              {benefits.map((b, i) => (
                <div
                  key={b.key}
                  className={`reveal reveal-delay-${i + 2} flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl bg-secondary/50 border border-border`}
                >
                  <span className="text-xl sm:text-2xl">{b.icon}</span>
                  <span className="font-semibold text-xs sm:text-sm text-foreground">{t(b.key)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
