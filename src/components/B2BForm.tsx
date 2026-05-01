"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";

export default function B2BForm() {
  const { t } = useLanguage();
  const ref = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const inputClasses =
    "w-full px-4 sm:px-5 py-3 sm:py-4 bg-primary-foreground/5 border border-primary-foreground/15 rounded-xl sm:rounded-2xl text-primary-foreground text-sm placeholder:text-primary-foreground/30 focus:outline-none focus:border-gold-light/50 focus:bg-primary-foreground/8 transition-all duration-300";

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-16 sm:py-20 md:py-28 lg:py-36 text-primary-foreground overflow-hidden"
      style={{
        background: "linear-gradient(170deg, #1e441d 0%, #0d210c 100%)",
      }}
    >
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(hsl(42 33% 95%) 1px, transparent 1px), linear-gradient(90deg, hsl(42 33% 95%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-4 sm:space-y-5 md:space-y-6 mb-8 sm:mb-10 md:mb-12">
            <span className="reveal text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-gold-light">
              {t("b2b.tag")}
            </span>
            <h2 className="reveal reveal-delay-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight whitespace-pre-line">
              {t("b2b.title")}
            </h2>
            <p className="reveal reveal-delay-2 text-sm sm:text-base md:text-lg opacity-70">
              {t("b2b.sub")}
            </p>
          </div>

          {submitted ? (
            <motion.div
              className="text-center py-12 sm:py-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-4xl sm:text-5xl mb-4">✨</div>
              <p className="text-lg sm:text-xl font-serif">Thank you! We'll be in touch soon.</p>
              <p className="text-xs sm:text-sm opacity-50 mt-2">Our team will get back to you shortly.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 md:space-y-6">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                <div className="reveal reveal-delay-2">
                  <input type="text" required placeholder={t("b2b.name")} className={inputClasses} />
                </div>
                <div className="reveal reveal-delay-3">
                  <input type="email" required placeholder={t("b2b.email")} className={inputClasses} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                <div className="reveal reveal-delay-3">
                  <input type="text" required placeholder={t("b2b.company")} className={inputClasses} />
                </div>
                <div className="reveal reveal-delay-4">
                  <input type="text" required placeholder={t("b2b.country")} className={inputClasses} />
                </div>
              </div>
              <div className="reveal reveal-delay-4">
                <textarea
                  rows={4}
                  required
                  placeholder={t("b2b.message")}
                  className={`${inputClasses} resize-none`}
                />
              </div>
              <div className="reveal reveal-delay-5 text-center pt-2">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative inline-flex items-center gap-2 sm:gap-3 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-xs sm:text-sm uppercase tracking-[0.15em] overflow-hidden disabled:opacity-60"
                  style={{
                    background: "linear-gradient(135deg, #8FB781, #6BB83A)",
                    color: "#fff",
                    boxShadow: "0 10px 40px -10px rgba(143,183,129,0.4)",
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 15px 50px -10px rgba(143,183,129,0.6)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">
                    {isSubmitting ? "Sending..." : t("b2b.submit")}
                  </span>
                  {!isSubmitting && (
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  )}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none" />
                </motion.button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
