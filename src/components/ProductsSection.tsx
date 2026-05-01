"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import flavorSalt from "@/assets/flavor-salt.png";
import flavorPeri from "@/assets/flavor-peri.png";
import flavorCheese from "@/assets/flavor-cheese.png";
import flavorHerbs from "@/assets/flavor-herbs.png";

const flavors = [
  { img: flavorSalt, name: { fr: "Sel de l'Himalaya", en: "Himalayan Salt" }, desc: { fr: "Subtil et raffiné", en: "Subtle and refined" } },
  { img: flavorPeri, name: { fr: "Peri Peri", en: "Peri Peri" }, desc: { fr: "Épicé et audacieux", en: "Spicy and bold" } },
  { img: flavorCheese, name: { fr: "Fromage", en: "Cheese" }, desc: { fr: "Crémeux et savoureux", en: "Creamy and savory" } },
  { img: flavorHerbs, name: { fr: "Herbes de Provence", en: "Herbs de Provence" }, desc: { fr: "Aromatique et frais", en: "Aromatic and fresh" } },
];

const ProductsSection = () => {
  const { language, t } = useLanguage();
  const ref = useScrollReveal();

  return (
    <section id="products" className="py-24 md:py-32 bg-background relative" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-6">
          <span className="reveal text-xs font-semibold tracking-[0.2em] uppercase text-accent">
            {t("products.tag")}
          </span>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-5xl font-serif font-bold leading-tight text-foreground whitespace-pre-line">
            {t("products.title")}
          </h2>
          <p className="reveal reveal-delay-2 text-lg text-muted-foreground">
            {t("products.sub")}
          </p>
        </div>

        {/* Flavor grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {flavors.map((flavor, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} product-card group cursor-pointer`}
            >
              <div className="relative bg-secondary/50 rounded-2xl p-6 pb-8 border border-border overflow-hidden">
                {/* Hover glow */}
                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500 rounded-2xl" />
                
                <div className="relative mb-6 flex justify-center">
                  <img
                    src={flavor.img.src}
                    alt={flavor.name[language]}
                    className="w-48 h-64 object-contain group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    width={600}
                    height={800}
                  />
                </div>

                <h3 className="font-serif text-xl font-bold text-foreground text-center">
                  {flavor.name[language]}
                </h3>
                <p className="text-sm text-muted-foreground text-center mt-2">
                  {flavor.desc[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
