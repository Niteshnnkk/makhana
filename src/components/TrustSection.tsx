"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const CountUp = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = Date.now();
          const animate = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          animate();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export default function TrustSection() {
  const { t } = useLanguage();
  const ref = useScrollReveal();

  const stats = [
    { value: 20, suffix: "+", label: t("trust.stat1"), icon: "📅" },
    { value: 15, suffix: "+", label: t("trust.stat2"), icon: "🌍" },
    { value: 500, suffix: "+", label: t("trust.stat3"), icon: "🤝" },
    { value: 98, suffix: "%", label: t("trust.stat4"), icon: "⭐" },
  ];

  return (
    <section className="relative py-16 sm:py-20 md:py-28 lg:py-36 bg-background overflow-hidden" ref={ref}>
      {/* Background massive text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[20vw] sm:text-[15vw] font-serif font-bold text-foreground/[0.02] leading-none">
          20+
        </span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-6 md:space-y-8">
          <span className="reveal text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-accent">
            {t("trust.tag")}
          </span>
          <h2 className="reveal reveal-delay-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight text-foreground whitespace-pre-line">
            {t("trust.title")}
          </h2>
          <p className="reveal reveal-delay-2 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {t("trust.p1")}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-10 sm:mt-12 md:mt-16 max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className={`reveal reveal-delay-${i + 2} text-center group`}
              whileHover={{ y: -4 }}
            >
              <div className="p-4 sm:p-6 rounded-2xl border border-border bg-card/50 group-hover:bg-card group-hover:shadow-card transition-all duration-500">
                <span className="text-2xl sm:text-3xl block mb-2 sm:mb-3">{stat.icon}</span>
                <div className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-accent">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 sm:mt-2 leading-relaxed">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
