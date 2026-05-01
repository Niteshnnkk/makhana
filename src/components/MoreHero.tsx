"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import heroProduct from "@/assets/hero-product.png";
import aeriLogo from "@/assets/aeri-logo.svg";

export default function MoreHero() {
  const productRef = useRef<HTMLDivElement>(null);

  // Subtle floating animation for product
  useEffect(() => {
    if (!productRef.current) return;
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(productRef.current, { y: -12, duration: 3, ease: "sine.inOut" })
      .to(productRef.current, { y: 12, duration: 3, ease: "sine.inOut" });
    return () => { tl.kill(); };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col overflow-hidden bg-[#a6b896]"
    >
      {/* ─── Top Nav Strip ─── */}
      <div className="relative z-30 flex items-center justify-between px-6 md:px-10 pt-5 text-white">
        {/* Left: Social icons */}
        <div className="flex items-center gap-2">
          {[
            // Instagram
            <svg key="ig" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>,
            // TikTok
            <svg key="tk" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .56.04.81.11v-3.5a6.37 6.37 0 00-.81-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.35 6.34 6.34 0 006.35-6.35V9.14a8.16 8.16 0 004.75 1.52V7.22a4.84 4.84 0 01-1-.53z" /></svg>,
            // YouTube
            <svg key="yt" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 00.5 6.19 31.56 31.56 0 000 12a31.56 31.56 0 00.5 5.81 3.02 3.02 0 002.12 2.14c1.84.55 9.38.55 9.38.55s7.54 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.56 31.56 0 0024 12a31.56 31.56 0 00-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" /></svg>,
          ].map((icon, i) => (
            <a
              key={i}
              href="#"
              className="w-10 h-10 rounded-full bg-[#f2f4ef] text-[#2e5229] flex items-center justify-center hover:bg-white transition-all duration-300"
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Center: Nav pills */}
        <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 gap-2">
          {["Nutrition", "Benefits", "Reviews"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="px-5 py-2 rounded-full text-[15px] font-medium tracking-tight text-white bg-black/10 hover:bg-black/20 hover:text-white transition-all duration-300 backdrop-blur-sm"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Right: Shop all button */}
        <a
          href="#products"
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-[16px] font-bold tracking-tight text-[#2e5229] bg-[#f2f4ef] hover:bg-white transition-all duration-300"
        >
          <div className="w-5 h-5 rounded-full border-2 border-[#2e5229] flex items-center justify-center">
            <svg className="w-3 h-3 text-[#2e5229]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </div>
          Shop all
        </a>
      </div>

      {/* ─── Brand Name (massive, center top) ─── */}
      <motion.div
        className="relative z-20 flex justify-center mt-0 w-full px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img
          src={typeof aeriLogo === "string" ? aeriLogo : aeriLogo.src}
          alt="AÉRI Logo"
          className="w-full max-w-[800px] h-auto drop-shadow-sm mix-blend-multiply"
        />
      </motion.div>

      {/* ─── "Buy now" pill CTA ─── */}
      <motion.div
        className="relative z-30 flex justify-center mt-6 mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <a
          href="#products"
          className="flex items-center gap-2 px-6 py-2 rounded-full text-[18px] font-bold tracking-tight text-white bg-[#1e441d] hover:bg-[#163515] transition-all duration-300"
        >
          <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center">
            <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </div>
          Buy now
        </a>
      </motion.div>

      {/* ─── Main Content: Product LEFT + Text RIGHT ─── */}
      <div className="flex-1 relative z-10 w-full overflow-hidden mt-auto pb-10">
        <div className="container mx-auto px-4 md:px-10 h-full min-h-[450px]">
          <div className="absolute inset-0 flex flex-col lg:flex-row items-end lg:items-center justify-between pt-10">

            {/* LEFT SIDE: Product + floating bubbles */}
            <motion.div
              className="relative w-full lg:w-[50%] h-full flex justify-center lg:justify-start items-end lg:items-center pt-24 lg:pt-0"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Handwritten script text + Arrow */}
              <motion.div
                className="absolute top-[8%] left-[2%] lg:left-[5%] z-30 hidden md:flex flex-row items-start"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <p
                  className="text-[#1e441d] leading-[1.3] pt-4"
                  style={{ fontFamily: "'Caveat', 'Coming Soon', cursive", fontSize: "26px", transform: "rotate(-8deg)" }}
                >
                  <span className="opacity-90">Real Matcha,</span>
                  <br />
                  <span className="opacity-90">Original Taste</span>
                </p>
                {/* Hand drawn arrow curving down to the bubbles */}
                <svg className="w-16 h-20 text-white ml-2 -mt-2" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ transform: "rotate(10deg)" }}>
                  <path d="M10 20 Q 30 70 60 90 M 45 80 L 60 90 L 65 75" />
                </svg>
              </motion.div>

              {/* Floating stat bubble: 20g Protein */}
              <motion.div
                className="absolute top-[8%] left-[22%] lg:left-[35%] z-30"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5, type: "spring" }}
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#f2f4ef]/95 backdrop-blur-sm border-0 flex flex-col items-center justify-center text-center shadow-lg">
                  <span className="text-3xl md:text-5xl font-black text-[#1e441d] leading-none tracking-tighter mb-0.5">20<span className="text-lg md:text-2xl font-bold tracking-normal uppercase">g</span></span>
                  <span className="text-[11px] md:text-[13px] font-medium text-[#1e441d] mt-1 leading-tight">of Protein</span>
                </div>
              </motion.div>

              {/* Floating stat bubble: 95% less sugar */}
              <motion.div
                className="absolute top-[32%] left-[8%] lg:left-[15%] z-30"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.5, type: "spring" }}
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#f2f4ef]/95 backdrop-blur-sm border-0 flex flex-col items-center justify-center text-center shadow-lg">
                  <span className="text-3xl md:text-5xl font-black text-[#1e441d] leading-none tracking-tighter mb-0.5">95<span className="text-lg md:text-2xl font-bold tracking-normal">%</span></span>
                  <span className="text-[11px] md:text-[13px] font-medium text-[#1e441d] mt-1 leading-tight">less Sugar</span>
                </div>
              </motion.div>

              {/* Floating stat bubble: 85MG of Caffeine */}
              <motion.div
                className="absolute top-[58%] left-[-5%] lg:left-[0%] z-30"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#f2f4ef]/95 backdrop-blur-sm border-0 flex flex-col items-center justify-center text-center shadow-lg">
                  <span className="text-3xl md:text-5xl font-black text-[#1e441d] leading-none tracking-tighter mb-0.5">85<span className="text-lg md:text-xl font-bold tracking-normal uppercase">MG</span></span>
                  <span className="text-[11px] md:text-[13px] font-medium text-[#1e441d] mt-1 leading-tight">of Caffeine</span>
                </div>
              </motion.div>

              {/* White decorative circle arc */}
              <div className="absolute top-[5%] lg:top-[5%] left-[8%] lg:left-[22%] w-[380px] h-[380px] md:w-[450px] md:h-[450px] lg:w-[500px] lg:h-[500px] rounded-full border-[10px] md:border-[16px] border-white pointer-events-none z-10" />

              {/* Product image */}
              <div ref={productRef} className="relative z-20 mt-10 md:mt-16 lg:mb-0 lg:ml-16">
                {/* Simulating tilt slightly with CSS transform */}
                <div style={{ transform: "rotate(10deg)" }}>
                  <img
                    src={heroProduct.src}
                    alt="Matcha Meets Protein Product"
                    className="w-[280px] sm:w-[320px] md:w-[360px] lg:w-[420px] object-contain drop-shadow-[0_40px_60px_rgba(30,68,29,0.3)]"
                    width={1000}
                    height={1200}
                  />
                </div>
              </div>
            </motion.div>

            {/* RIGHT SIDE: Massive Typography & Text */}
            <motion.div
              className="relative w-full lg:w-[50%] flex flex-col justify-end lg:justify-center items-end lg:items-start -mb-5 lg:mb-0 z-10 lg:pl-10 mix-blend-normal"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col items-center lg:items-start leading-[0.85] font-black w-full" style={{ fontSize: "clamp(60px, 9vw, 130px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
                <span className="text-white tracking-tighter w-full text-right lg:text-left drop-shadow-md">MATCHA</span>
                <span className="text-[#1e441d] tracking-tighter w-full text-right lg:text-left drop-shadow-sm ml-[-5px]">MEETS</span>
                <span className="text-[#1e441d] tracking-tighter w-full text-right lg:text-left drop-shadow-sm">PROTEIN</span>
              </div>

              {/* Description Paragraph */}
              <motion.div
                className="mt-6 md:mt-8 max-w-sm lg:max-w-[420px] w-full relative pl-4 lg:pl-0 pr-4 lg:pr-0 self-end lg:self-start text-right lg:text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <p className="text-[#1e441d] font-medium text-[16px] md:text-[18px] leading-[1.2] tracking-tight">
                  Our More Protein Iced Matcha Latte blends matcha with protein and glucomannan, a natural fiber that supports weight loss.
                </p>
                {/* Squiggly line below */}
                <svg className="w-[180px] h-6 mt-1 text-white ml-auto lg:ml-auto lg:mr-0 inline-block mr-4" viewBox="0 0 200 20" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5,10 Q20,20 35,5 T65,5 T95,5 T125,5 T155,5 T185,5" />
                </svg>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>


    </section>
  );
}
