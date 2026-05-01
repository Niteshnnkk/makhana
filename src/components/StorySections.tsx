"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import InteractiveHero from "./InteractiveHero";
import AboutSection from "./AboutSection";
import CulturalSection from "./CulturalSection";
import heroProduct from "@/assets/hero-product.png";

export default function StorySections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // On mobile: less horizontal movement to prevent overflow
  // Constant horizontally because it's only visible in the 2nd section
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile ? ["0vw", "0vw"] : ["-25vw", "-25vw"]
  );

  // Hide completely in the 1st section (up to 0.25 progress)
  // Fade in smoothly as the 2nd section becomes active (0.25 to 0.4)
  // Visible in 2nd section
  // Fade out as 3rd section enters (0.6 to 0.75)
  // Hidden in 3rd section
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.4, 0.6, 0.75, 1], [0, 0, 1, 1, 0, 0]);

  return (
    <div ref={containerRef} className="relative">
      <div className="relative z-10 space-y-0">
        <InteractiveHero />
        <AboutSection />
        <CulturalSection />
      </div>

      {/* Floating 3D Product Overlay — hidden on small mobile to avoid overlap */}
      <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none z-40 hidden md:block">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          <motion.div
            style={{ x, opacity }}
            className="flex items-center justify-center w-[280px] md:w-[350px] lg:w-[500px]"
          >
            <motion.div
              className="w-full h-full"
            >
               {/* Continuous subtle rotation & float for the 2nd section */}
               <motion.div
                 className="w-full h-full"
                 animate={{
                   y: [-10, 10, -10],
                   rotateZ: [-2, 2, -2],
                   rotateY: [-5, 5, -5]
                 }}
                 transition={{
                   repeat: Infinity,
                   duration: 6,
                   ease: "easeInOut"
                 }}
               >
                <img
                  src={heroProduct.src}
                  alt="NUPY Makhana Premium"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
