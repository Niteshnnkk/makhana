"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Logo from "./Logo";
import MarqueeStrip from "./MarqueeStrip";

export default function Footer() {
  const { t } = useLanguage();

  const links = ["about", "origin", "products", "apero", "contact"];

  return (
    <footer className="relative overflow-hidden" style={{ background: "#0d210c" }}>
      {/* Marquee strip above footer */}
      <MarqueeStrip variant="dark" speed="slow" />

      {/* Main footer content */}
      <div className="relative py-12 sm:py-16 md:py-20">
        {/* Massive NUPY background text */}
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none select-none overflow-hidden">
          <span
            className="font-serif font-bold text-white/[0.02] leading-none tracking-tight translate-y-[30%]"
            style={{ fontSize: "min(35vw, 400px)" }}
          >
            NUPY
          </span>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-12">
            {/* Brand */}
            <div className="space-y-3 sm:space-y-4">
              <Logo className="h-12 sm:h-14 md:h-16 w-auto" />
              <p className="text-xs sm:text-sm text-primary-foreground/40 leading-relaxed max-w-xs">
                {t("footer.tagline")}
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-3 sm:mb-4 text-primary-foreground/30">
                {t("footer.links")}
              </h4>
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {links.map((link) => (
                  <a
                    key={link}
                    href={`#${link}`}
                    className="text-xs sm:text-sm text-primary-foreground/40 hover:text-[#8FB781] transition-colors duration-300"
                  >
                    {t(`nav.${link}`)}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-3 sm:mb-4 text-primary-foreground/30">
                {t("footer.contact")}
              </h4>
              <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-primary-foreground/40">
                <p>contact@nupy.fr</p>
                <p>+33 1 23 45 67 89</p>
                <p>Paris, France</p>
              </div>
              {/* Social links */}
              <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-6">
                {[
                  { name: "Instagram", icon: "📸" },
                  { name: "LinkedIn", icon: "💼" },
                  { name: "Twitter", icon: "🐦" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary-foreground/10 flex items-center justify-center text-sm hover:border-[#8FB781]/30 hover:bg-[#8FB781]/5 transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/10 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-[10px] sm:text-xs text-primary-foreground/25">
              © {new Date().getFullYear()} NUPY — H&G Ventures Pvt Ltd. {t("footer.rights")}
            </p>
            <p className="text-[10px] sm:text-xs text-primary-foreground/15">
              Matcha Premium · Super-Drink
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
