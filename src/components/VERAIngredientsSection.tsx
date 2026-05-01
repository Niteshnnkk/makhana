"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";

const ingredients = [
  {
    nameKey: "ingredients.item1.name",
    descKey: "ingredients.item1.desc",
    emoji: "🪷",
    color: "hsl(340 60% 55%)",
    bg: "from-pink-500/10 to-rose-400/5",
  },
  {
    nameKey: "ingredients.item2.name",
    descKey: "ingredients.item2.desc",
    emoji: "🫒",
    color: "hsl(120 40% 45%)",
    bg: "from-green-500/10 to-emerald-400/5",
  },
  {
    nameKey: "ingredients.item3.name",
    descKey: "ingredients.item3.desc",
    emoji: "🧂",
    color: "hsl(200 30% 60%)",
    bg: "from-blue-400/10 to-sky-300/5",
  },
  {
    nameKey: "ingredients.item4.name",
    descKey: "ingredients.item4.desc",
    emoji: "🌶️",
    color: "hsl(15 80% 55%)",
    bg: "from-red-500/10 to-orange-400/5",
  },
  {
    nameKey: "ingredients.item5.name",
    descKey: "ingredients.item5.desc",
    emoji: "🧀",
    color: "hsl(45 80% 55%)",
    bg: "from-yellow-500/10 to-amber-400/5",
  },
  {
    nameKey: "ingredients.item6.name",
    descKey: "ingredients.item6.desc",
    emoji: "🌿",
    color: "hsl(160 40% 45%)",
    bg: "from-teal-500/10 to-green-400/5",
  },
];

export default function IngredientsSection() {
  const { t } = useLanguage();
  const ref = useScrollReveal();

  return (
    <section
      id="ingredients"
      ref={ref}
      className="relative py-16 sm:py-20 md:py-28 lg:py-36 bg-background overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <span className="reveal text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-accent">
            {t("ingredients.tag")}
          </span>
          <h2 className="reveal reveal-delay-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight text-foreground mt-3 sm:mt-4 whitespace-pre-line">
            {t("ingredients.title")}
          </h2>
          <p className="reveal reveal-delay-2 text-sm sm:text-base md:text-lg text-muted-foreground mt-3 sm:mt-4 leading-relaxed">
            {t("ingredients.sub")}
          </p>
        </div>

        {/* Ingredient cards — scrollable horizontal on mobile, grid on desktop */}
        <div className="lg:hidden overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          <div className="flex gap-4" style={{ width: "max-content" }}>
            {ingredients.map((ing, i) => (
              <motion.div
                key={ing.nameKey}
                className={`reveal reveal-delay-${Math.min(i + 1, 5)} flex-shrink-0 w-56 sm:w-64`}
                whileHover={{ scale: 1.03, y: -4 }}
              >
                <div
                  className={`relative h-full p-5 rounded-2xl border border-border bg-gradient-to-br ${ing.bg} overflow-hidden group cursor-pointer`}
                >
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500 rounded-2xl pointer-events-none" />
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                    style={{
                      background: `${ing.color}15`,
                      boxShadow: `0 0 20px ${ing.color}15`,
                    }}
                  >
                    {ing.emoji}
                  </div>
                  <h3 className="font-serif font-bold text-base text-foreground mb-2">{t(ing.nameKey)}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{t(ing.descKey)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop grid */}
        <div className="hidden lg:grid grid-cols-3 gap-5">
          {ingredients.map((ing, i) => (
            <motion.div
              key={ing.nameKey}
              className={`reveal reveal-delay-${Math.min(i + 1, 5)}`}
              whileHover={{ scale: 1.04, y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div
                className={`relative h-full p-6 rounded-2xl border border-border bg-gradient-to-br ${ing.bg} overflow-hidden group cursor-pointer`}
              >
                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500 rounded-2xl pointer-events-none" />
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4"
                  style={{
                    background: `${ing.color}15`,
                    boxShadow: `0 0 25px ${ing.color}15`,
                  }}
                >
                  {ing.emoji}
                </div>
                <h3 className="font-serif font-bold text-lg text-foreground mb-2">{t(ing.nameKey)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(ing.descKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
