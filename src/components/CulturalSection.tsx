"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CulturalSection = () => {
  const { t } = useLanguage();
  const ref = useScrollReveal();

  return (
    <section id="culture" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-secondary/30 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Text content */}
          <div className="space-y-5 sm:space-y-6 md:space-y-8 text-center">
            <div className="reveal">
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-accent">
                Héritage Millénaire
              </span>
            </div>
            <h2 className="reveal reveal-delay-1 text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-tight text-foreground whitespace-pre-line">
              L'Âme et la Culture du Makhana
            </h2>
            <p className="reveal reveal-delay-2 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Cultivé dans les bassins sacrés du Bihar en Inde, le Makhana est bien plus qu'un simple encas. C'est un symbole de pureté et un super-aliment utilisé depuis des millénaires dans la médecine ayurvédique.
            </p>
            <p className="reveal reveal-delay-3 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Aujourd'hui, nous vous apportons ce trésor ancestral, soigneusement récolté à la main, torréfié à la perfection et réinventé pour accompagner vos moments de partage avec vos proches.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6 text-left max-w-3xl mx-auto">
              <div className="reveal reveal-delay-4 p-5 sm:p-6 rounded-2xl bg-background border border-border">
                <h4 className="font-bold text-lg text-foreground mb-2">Tradition</h4>
                <p className="text-sm text-muted-foreground">Une récolte artisanale préservée depuis des générations.</p>
              </div>
              <div className="reveal reveal-delay-5 p-5 sm:p-6 rounded-2xl bg-background border border-border">
                <h4 className="font-bold text-lg text-foreground mb-2">Ayurveda</h4>
                <p className="text-sm text-muted-foreground">Reconnu pour ses propriétés équilibrantes et nutritives.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CulturalSection;
