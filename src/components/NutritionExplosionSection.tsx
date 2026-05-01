"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import heroProduct from "@/assets/hero-product.png";
import makhanaImg from "@/assets/makhana-single.png";

/* ────────── Nutritional Data ────────── */
const nutrients = [
  { name: "Fibre",         value: "14.5 gm",  color: "#8B6914", angle: -90 },
  { name: "Fat",           value: "0.1 gm",   color: "#6B8E23", angle: -54 },
  { name: "Calcium",       value: "60 mg",    color: "#CD853F", angle: -18 },
  { name: "Protein",       value: "9.7 gm",   color: "#B8860B", angle: 18 },
  { name: "Carbs",         value: "77 gm",    color: "#DAA520", angle: 54 },
  { name: "Magnesium",     value: "67.2 mg",  color: "#A0522D", angle: 90 },
  { name: "Potassium",     value: "500 mg",   color: "#8B7355", angle: 126 },
  { name: "Phosphorus",    value: "200 mg",   color: "#BC8F8F", angle: 162 },
  { name: "Iron",          value: "1.4 mg",   color: "#C19A6B", angle: 198 },
  { name: "Sodium",        value: "210 mg",   color: "#D2B48C", angle: 234 },
];

/* ────────── Orbit positions ────────── */
function getOrbitPosition(index: number, radiusX: number, radiusY: number) {
  const angleDeg = nutrients[index].angle;
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: Math.cos(angleRad) * radiusX,
    y: Math.sin(angleRad) * radiusY,
  };
}

/* ────────── Single Makhana Piece ────────── */
function MakhanaPiece({
  nutrient,
  index,
  isExploded,
  radiusX,
  radiusY,
  pieceSize,
  labelFontSize,
  valueFontSize,
}: {
  nutrient: typeof nutrients[0];
  index: number;
  isExploded: boolean;
  radiusX: number;
  radiusY: number;
  pieceSize: number;
  labelFontSize: number;
  valueFontSize: number;
}) {
  const { x, y } = getOrbitPosition(index, radiusX, radiusY);
  const floatDelay = index * 0.3;

  return (
    <motion.div
      className="absolute flex flex-col items-center"
      style={{ zIndex: 10 + index }}
      initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
      animate={
        isExploded
          ? { x, y, scale: 1, opacity: 1 }
          : { x: 0, y: 0, scale: 0, opacity: 0 }
      }
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 14,
        delay: index * 0.08,
        duration: 0.8,
      }}
    >
      <motion.div
        animate={
          isExploded
            ? {
                y: [0, -5, 0, 4, 0],
                rotate: [0, 2, -1.5, 1, 0],
              }
            : {}
        }
        transition={{
          repeat: Infinity,
          duration: 3 + (index % 3),
          delay: floatDelay,
          ease: "easeInOut",
        }}
        className="flex flex-col items-center"
      >
        {/* Makhana image */}
        <div
          className="relative rounded-full flex items-center justify-center"
          style={{ width: pieceSize, height: pieceSize }}
        >
          <img
            src={makhanaImg.src}
            alt={nutrient.name}
            className="w-full h-full object-contain drop-shadow-lg"
            style={{
              filter: `drop-shadow(0 3px 8px rgba(0,0,0,0.18))`,
              transform: `rotate(${index * 36}deg)`,
            }}
          />
          <div
            className="absolute inset-0 rounded-full blur-lg opacity-25"
            style={{ backgroundColor: nutrient.color }}
          />
        </div>

        {/* Nutrient label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={isExploded ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ delay: index * 0.08 + 0.4, duration: 0.5 }}
          className="mt-1 text-center"
        >
          <div
            className="px-1.5 py-0.5 rounded-full text-white font-bold shadow-md whitespace-nowrap"
            style={{
              fontSize: `${labelFontSize}px`,
              lineHeight: "1.2",
              background: `linear-gradient(135deg, ${nutrient.color}, ${nutrient.color}dd)`,
              boxShadow: `0 3px 10px ${nutrient.color}44`,
            }}
          >
            {nutrient.name}
          </div>
          <div className="font-bold mt-0.5 text-foreground font-serif" style={{ fontSize: `${valueFontSize}px` }}>
            {nutrient.value}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ────────── Burst Particles ────────── */
function BurstParticles({ isExploded, scale }: { isExploded: boolean; scale: number }) {
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      angle: (i / 20) * 360,
      distance: (80 + Math.random() * 120) * scale,
      size: 3 + Math.random() * 5,
      delay: Math.random() * 0.3,
      hue: 40 + Math.random() * 20,
      sat: 60 + Math.random() * 30,
      light: 50 + Math.random() * 20,
    }))
  );

  return (
    <>
      {particles.map((p, i) => {
        const rad = (p.angle * Math.PI) / 180;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              background: `hsl(${p.hue}, ${p.sat}%, ${p.light}%)`,
            }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={
              isExploded
                ? {
                    x: Math.cos(rad) * p.distance,
                    y: Math.sin(rad) * p.distance,
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                  }
                : { x: 0, y: 0, opacity: 0, scale: 0 }
            }
            transition={{
              duration: 1,
              delay: p.delay,
              ease: "easeOut",
            }}
          />
        );
      })}
    </>
  );
}

/* ────────── Main Section ────────── */
export default function NutritionExplosionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });
  const [isExploded, setIsExploded] = useState(false);
  const [showPacket, setShowPacket] = useState(true);
  const [packetShake, setPacketShake] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  // Responsive dimensions
  const [radiusX, setRadiusX] = useState(300);
  const [radiusY, setRadiusY] = useState(270);
  const [stageHeight, setStageHeight] = useState(620);
  const [pieceSize, setPieceSize] = useState(55);
  const [labelFontSize, setLabelFontSize] = useState(9);
  const [valueFontSize, setValueFontSize] = useState(11);
  const [particleScale, setParticleScale] = useState(1);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 400) {
        // Very small phones
        setRadiusX(90);
        setRadiusY(100);
        setStageHeight(340);
        setPieceSize(32);
        setLabelFontSize(6);
        setValueFontSize(7);
        setParticleScale(0.4);
      } else if (w < 640) {
        // Normal phones
        setRadiusX(110);
        setRadiusY(120);
        setStageHeight(380);
        setPieceSize(38);
        setLabelFontSize(7);
        setValueFontSize(8);
        setParticleScale(0.5);
      } else if (w < 768) {
        // Large phones / small tablets
        setRadiusX(150);
        setRadiusY(150);
        setStageHeight(450);
        setPieceSize(42);
        setLabelFontSize(8);
        setValueFontSize(9);
        setParticleScale(0.65);
      } else if (w < 1024) {
        // Tablets
        setRadiusX(200);
        setRadiusY(190);
        setStageHeight(520);
        setPieceSize(48);
        setLabelFontSize(8);
        setValueFontSize(10);
        setParticleScale(0.8);
      } else {
        // Desktop
        setRadiusX(300);
        setRadiusY(270);
        setStageHeight(620);
        setPieceSize(55);
        setLabelFontSize(9);
        setValueFontSize(11);
        setParticleScale(1);
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const resetAnimation = useCallback(() => {
    setIsExploded(false);
    setShowPacket(true);
    setPacketShake(false);
    setAnimKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (isInView) {
      const shakeTimer = setTimeout(() => setPacketShake(true), 400);
      const explodeTimer = setTimeout(() => {
        setPacketShake(false);
        setIsExploded(true);
        setTimeout(() => setShowPacket(false), 600);
      }, 1600);

      return () => {
        clearTimeout(shakeTimer);
        clearTimeout(explodeTimer);
      };
    } else {
      resetAnimation();
    }
  }, [isInView, resetAnimation]);

  return (
    <section
      ref={sectionRef}
      id="nutrition-explosion"
      className="py-16 sm:py-20 md:py-24 lg:py-32 relative bg-gradient-to-b from-background via-secondary/20 to-background"
      style={{ overflow: "visible" }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-16 md:w-32 h-16 md:h-32 rounded-full bg-accent/8 blur-2xl" />
        <div className="absolute bottom-1/4 left-1/4 w-24 md:w-48 h-24 md:h-48 rounded-full bg-accent/6 blur-2xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Title */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-12 space-y-3 sm:space-y-4 md:space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-accent">
            Valeur Nutritionnelle
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold leading-tight text-foreground">
            La Puissance dans
            <br />
            <span className="text-gradient-gold">chaque Makhana</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Pour 100g de Makhana premium, découvrez un profil nutritionnel
            exceptionnel qui en fait le super-aliment par excellence.
          </p>
        </motion.div>

        {/* ────────── Animation Stage ────────── */}
        <div className="relative w-full flex justify-center items-center" style={{ minHeight: `${stageHeight}px` }}>
          <div className="relative flex items-center justify-center">
            {/* Burst particles */}
            <BurstParticles key={`burst-${animKey}`} isExploded={isExploded} scale={particleScale} />

            {/* Center Ring Glow */}
            <motion.div
              className="absolute w-20 sm:w-28 md:w-40 h-20 sm:h-28 md:h-40 rounded-full"
              style={{
                background: "radial-gradient(circle, hsl(43 50% 54% / 0.2), transparent 70%)",
              }}
              animate={
                isExploded
                  ? { scale: [1, 3, 2], opacity: [0, 0.6, 0.2] }
                  : { scale: 1, opacity: 0 }
              }
              transition={{ duration: 1.5 }}
            />

            {/* Central "Per 100 gm" Badge */}
            <AnimatePresence mode="wait">
              {isExploded && !showPacket && (
                <motion.div
                  key={`badge-${animKey}`}
                  className="absolute z-30 flex flex-col items-center"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.5 }}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 lg:w-36 lg:h-36 rounded-full bg-gradient-to-br from-accent to-accent/80 flex flex-col items-center justify-center shadow-gold border-2 sm:border-4 border-white/30">
                    <span className="text-white font-serif text-sm sm:text-base md:text-lg lg:text-xl font-bold">100g</span>
                    <span className="text-white/80 text-[7px] sm:text-[8px] md:text-[10px] lg:text-xs uppercase tracking-wider mt-0.5">
                      Makhana
                    </span>
                  </div>
                  {/* Pulsing ring */}
                  <motion.div
                    className="absolute w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 lg:w-36 lg:h-36 rounded-full border-2 border-accent/40"
                    animate={{
                      scale: [1, 1.4, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{ repeat: Infinity, duration: 2.5 }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* The Packet (before explosion) */}
            <AnimatePresence mode="wait">
              {showPacket && (
                <motion.div
                  key={`packet-${animKey}`}
                  className="relative z-20"
                  initial={{ scale: 0.6, opacity: 0, y: 50 }}
                  animate={
                    isInView
                      ? packetShake
                        ? {
                            scale: 1,
                            opacity: 1,
                            y: 0,
                            rotate: [0, -3, 3, -3, 3, -2, 2, 0],
                            x: [0, -5, 5, -5, 5, -3, 3, 0],
                          }
                        : { scale: 1, opacity: 1, y: 0 }
                      : { scale: 0.6, opacity: 0, y: 50 }
                  }
                  exit={{
                    scale: 1.3,
                    opacity: 0,
                    transition: { duration: 0.5 },
                  }}
                  transition={
                    packetShake
                      ? { duration: 0.8, repeat: Infinity, ease: "easeInOut" }
                      : { type: "spring", stiffness: 150, damping: 12 }
                  }
                >
                  <img
                    src={heroProduct.src}
                    alt="NUPY Makhana Packet"
                    className="w-32 sm:w-40 md:w-52 lg:w-64 xl:w-72 drop-shadow-2xl"
                  />
                  <div className="absolute inset-0 -z-10 blur-3xl opacity-40 bg-accent rounded-full scale-75" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Makhana Pieces */}
            {nutrients.map((nutrient, i) => (
              <MakhanaPiece
                key={`${nutrient.name}-${animKey}`}
                nutrient={nutrient}
                index={i}
                isExploded={isExploded}
                radiusX={radiusX}
                radiusY={radiusY}
                pieceSize={pieceSize}
                labelFontSize={labelFontSize}
                valueFontSize={valueFontSize}
              />
            ))}
          </div>
        </div>

        {/* Bottom summary bar */}
        <motion.div
          className="mt-6 sm:mt-8 md:mt-12 flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isExploded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {[
            { label: "Sans Gluten", icon: "🌾" },
            { label: "Végan", icon: "🌱" },
            { label: "Riche en Fibres", icon: "💪" },
            { label: "Faible en Gras", icon: "❤️" },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-full bg-card border border-border shadow-card"
            >
              <span className="text-sm md:text-lg">{badge.icon}</span>
              <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-foreground">{badge.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
