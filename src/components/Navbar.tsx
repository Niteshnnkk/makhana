"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import Logo from "./Logo";

const navItems = [
  { key: "nav.about", href: "#about" },
  { key: "nav.products", href: "#products" },
  { key: "nav.origin", href: "#origin" },
  { key: "nav.contact", href: "#contact" },
];

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  const handleScroll = useCallback(() => {
    const curr = window.scrollY;
    setScrolled(curr > 50);
    if (curr > lastScroll && curr > 300) setHidden(true);
    else setHidden(false);
    setLastScroll(curr);
  }, [lastScroll]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ${
          scrolled
            ? "py-2 sm:py-3"
            : "py-3 sm:py-5"
        }`}
        animate={{ y: hidden && !menuOpen ? -100 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container mx-auto px-3 sm:px-4 md:px-6">
          <div
            className={`flex items-center justify-between rounded-full px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 transition-all duration-500 ${
              scrolled
                ? "bg-background/80 backdrop-blur-xl border border-border/50 shadow-card"
                : "bg-transparent"
            }`}
          >
            {/* Logo */}
            <a href="#hero" className="flex-shrink-0">
              <Logo className="w-20 h-8 sm:w-24 sm:h-10 md:w-28 md:h-10" />
            </a>

            {/* Desktop nav items */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="px-4 xl:px-5 py-2 rounded-full text-xs font-semibold tracking-[0.1em] uppercase text-foreground/70 hover:text-foreground hover:bg-secondary/60 transition-all duration-300"
                >
                  {t(item.key)}
                </a>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language toggle */}
              <button
                onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase border border-border/50 text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
              >
                <span className={language === "fr" ? "text-accent" : ""}>FR</span>
                <span className="text-border">/</span>
                <span className={language === "en" ? "text-accent" : ""}>EN</span>
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col items-center justify-center w-8 h-8 sm:w-10 sm:h-10 gap-1.5"
                aria-label="Toggle menu"
              >
                <motion.span
                  className="block w-5 sm:w-6 h-[2px] bg-foreground rounded-full origin-center"
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 5 : 0,
                  }}
                />
                <motion.span
                  className="block w-5 sm:w-6 h-[2px] bg-foreground rounded-full"
                  animate={{ opacity: menuOpen ? 0 : 1 }}
                />
                <motion.span
                  className="block w-5 sm:w-6 h-[2px] bg-foreground rounded-full origin-center"
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? -5 : 0,
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[998] bg-primary/95 backdrop-blur-xl flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <nav className="flex flex-col items-center gap-4 sm:gap-6">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary-foreground hover:text-gold transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                >
                  {t(item.key)}
                </motion.a>
              ))}
              {/* Language toggle mobile */}
              <motion.button
                onClick={() => {
                  setLanguage(language === "fr" ? "en" : "fr");
                  setMenuOpen(false);
                }}
                className="mt-4 sm:mt-6 px-6 py-3 rounded-full border border-primary-foreground/30 text-primary-foreground text-sm font-bold tracking-wider uppercase"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                {language === "fr" ? "English" : "Français"}
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
