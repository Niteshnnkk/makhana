"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import heroProduct from "@/assets/hero-product.png";
import makhanaImg from "@/assets/makhana-single.png";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Floating product animation
  useEffect(() => {
    if (!productRef.current) return;
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(productRef.current, {
      y: -20,
      rotateZ: 2,
      rotateY: 5,
      duration: 3,
      ease: "sine.inOut",
    }).to(productRef.current, {
      y: 20,
      rotateZ: -2,
      rotateY: -5,
      duration: 3,
      ease: "sine.inOut",
    });
    return () => { tl.kill(); };
  }, []);

  // Parallax for background text
  useEffect(() => {
    const handleScroll = () => {
      if (!bgTextRef.current || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = -rect.top / window.innerHeight;
      bgTextRef.current.style.transform = `translateY(${progress * 80}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Floating makhana particles data
  const particles = Array.from({ length: isMobile ? 5 : 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 20 + Math.random() * 30,
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 8,
  }));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden grain-overlay"
      style={{
        background: "linear-gradient(170deg, hsl(42 33% 96%) 0%, hsl(42 40% 91%) 50%, hsl(42 33% 94%) 100%)",
      }}
    >
      {/* Massive "NUPY" background text */}
      <div
        ref={bgTextRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      >
        <h1
          className="font-serif font-bold text-foreground/[0.04] leading-none tracking-tight"
          style={{
            fontSize: isMobile ? "30vw" : "22vw",
          }}
        >
          NUPY
        </h1>
      </div>

      {/* Decorative circles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute top-[15%] left-[10%] w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 rounded-full border border-accent/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-[10%] right-[5%] w-40 h-40 sm:w-52 sm:h-52 md:w-80 md:h-80 rounded-full border border-forest/5"
          animate={{ rotate: -360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        />
        {/* Gold accent blob */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full animate-pulse-glow"
          style={{
            background: "radial-gradient(circle, hsl(43 50% 54% / 0.08), transparent 70%)",
          }}
        />
      </div>

      {/* Floating makhana particles */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {particles.map((p) => (
          <motion.img
            key={p.id}
            src={makhanaImg.src}
            alt=""
            className="absolute opacity-10"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 10, 0],
              rotate: [0, 15, -10, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-0 py-20 sm:py-24 md:py-32">
        {/* Left: Text content */}
        <motion.div
          className="flex-1 text-center lg:text-left max-w-xl lg:max-w-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-4 sm:mb-6"
          >
            <span className="inline-block px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-[9px] sm:text-[10px] font-bold tracking-[0.25em] uppercase border border-accent/30 text-accent bg-accent/5">
              Makhana Premium · Super-Aliment
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            className="text-9xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold leading-[1.1] text-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Le Snack Premium
            <br />
            <span className="text-gradient-gold">qui Révolutionne</span>
            <br />
            l&apos;Apéro
          </motion.h2>

          {/* Sub */}
          <motion.p
            className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Découvrez le makhana — un super-aliment ancestral d&apos;Inde,
            réinventé pour le palais français. Sans gluten, riche en protéines,
            naturellement délicieux.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <motion.a
              href="#products"
              className="group relative px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-xs sm:text-sm uppercase tracking-[0.15em] text-white overflow-hidden w-full sm:w-auto text-center"
              style={{
                background: "linear-gradient(135deg, hsl(43 50% 54%), hsl(43 45% 45%))",
                boxShadow: "0 10px 40px -10px hsl(43 50% 54% / 0.4)",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 15px 50px -10px hsl(43 50% 54% / 0.6)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Découvrir Nos Saveurs</span>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.2) 50%, transparent 60%)",
                  animation: "shimmer 2s linear infinite",
                  backgroundSize: "200% 100%",
                }}
              />
            </motion.a>
            <motion.a
              href="#contact"
              className="px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-xs sm:text-sm uppercase tracking-[0.15em] text-foreground border border-foreground/20 hover:border-foreground/40 transition-colors w-full sm:w-auto text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact B2B
            </motion.a>
          </motion.div>

          {/* Quick badges */}
          <motion.div
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-2 sm:gap-3 justify-center lg:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            {[
              { icon: "🌾", label: "Sans Gluten" },
              { icon: "🌱", label: "Végan" },
              { icon: "💪", label: "Protéines" },
              { icon: "✨", label: "Naturel" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/80 border border-border text-[10px] sm:text-xs font-medium text-muted-foreground"
              >
                <span>{badge.icon}</span>
                <span>{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Product */}
        <motion.div
          className="flex-1 flex items-center justify-center relative"
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Glow behind product */}
          <div
            className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-full animate-pulse-glow"
            style={{
              background: "radial-gradient(circle, hsl(43 50% 54% / 0.15), transparent 70%)",
            }}
          />

          {/* Orbit rings */}
          <motion.div
            className="absolute w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] rounded-full border border-accent/8"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-44 h-44 sm:w-60 sm:h-60 md:w-80 md:h-80 lg:w-[380px] lg:h-[380px] rounded-full border border-forest/5"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />

          {/* Product image */}
          <div
            ref={productRef}
            className="relative z-10"
            style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
          >
            <img
              src={heroProduct.src}
              alt="NUPY Makhana Premium"
              className="w-48 sm:w-56 md:w-72 lg:w-80 xl:w-96 h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.2)]"
              width={800}
              height={1000}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.3em] uppercase text-muted-foreground">
          Scroll
        </span>
        <motion.div
          className="w-5 h-8 sm:w-6 sm:h-9 rounded-full border-2 border-foreground/20 flex items-start justify-center p-1"
          animate={{ borderColor: ["hsl(153 37% 12% / 0.2)", "hsl(43 50% 54% / 0.4)", "hsl(153 37% 12% / 0.2)"] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 rounded-full bg-accent"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
