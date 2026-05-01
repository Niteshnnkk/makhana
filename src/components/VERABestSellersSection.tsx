"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import flavorSalt from "@/assets/flavor-salt.png";
import flavorPeri from "@/assets/flavor-peri.png";
import flavorCheese from "@/assets/flavor-cheese.png";
import flavorHerbs from "@/assets/flavor-herbs.png";

const products = [
  {
    img: flavorSalt,
    name: "Himalayan Salt",
    desc: "Subtil et raffiné — the elegance of pure Himalayan minerals.",
    price: "€4.99",
    badge: "Best Seller",
    badgeColor: "#D4A853",
  },
  {
    img: flavorPeri,
    name: "Peri Peri",
    desc: "Épicé et audacieux — bold African spice meets Indian crunch.",
    price: "€4.99",
    badge: "Spicy",
    badgeColor: "#E85D3A",
  },
  {
    img: flavorCheese,
    name: "Fromage",
    desc: "Crémeux et savoureux — artisanal French cheese in every bite.",
    price: "€4.99",
    badge: "New",
    badgeColor: "#6BB83A",
  },
  {
    img: flavorHerbs,
    name: "Herbes de Provence",
    desc: "Aromatique et frais — a Mediterranean garden in your hands.",
    price: "€4.99",
    badge: "Popular",
    badgeColor: "#8B6AB8",
  },
];

function ProductCard3D({
  product,
  index,
  isInView,
}: {
  product: (typeof products)[0];
  index: number;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    cardRef.current.style.transform = `perspective(800px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)";
    }
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 100,
        rotateY: index % 2 === 0 ? -20 : 20,
        scale: 0.8,
      }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotateY: 0, scale: 1 }
          : { opacity: 0, y: 100, rotateY: index % 2 === 0 ? -20 : 20, scale: 0.8 }
      }
      transition={{
        duration: 1,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative"
    >
      <div
        ref={cardRef}
        className="relative group rounded-3xl overflow-hidden cursor-pointer"
        style={{
          transition: "transform 0.12s ease-out",
          transformStyle: "preserve-3d",
          boxShadow: isHovered
            ? "0 40px 80px -15px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)"
            : "0 15px 50px -10px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        {/* Glassmorphic card body */}
        <div
          className="relative z-10"
          style={{
            background:
              "linear-gradient(170deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {/* Badge */}
          <div className="absolute top-4 left-4 z-20">
            <span
              className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
              style={{ background: product.badgeColor }}
            >
              {product.badge}
            </span>
          </div>

          {/* Product Image */}
          <div className="relative pt-8 pb-4 px-6 flex justify-center">
            {/* Glow */}
            <div
              className="absolute inset-0 m-auto w-40 h-40 rounded-full blur-[60px] transition-all duration-700"
              style={{
                background: `${product.badgeColor}30`,
                transform: isHovered ? "scale(1.5)" : "scale(0.8)",
                opacity: isHovered ? 0.8 : 0.3,
              }}
            />
            <motion.img
              src={product.img.src}
              alt={product.name}
              className="relative z-10 w-36 h-48 md:w-44 md:h-60 object-contain"
              animate={
                isHovered
                  ? { y: -15, scale: 1.1, rotateZ: 3 }
                  : { y: 0, scale: 1, rotateZ: 0 }
              }
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>

          {/* Info */}
          <div className="px-6 pb-6 text-center">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">
              {product.name}
            </h3>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              {product.desc}
            </p>

            {/* Price + Button */}
            <div className="flex items-center justify-between">
              <span className="text-2xl font-serif font-bold text-accent">
                {product.price}
              </span>
              <motion.button
                className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-300"
                style={{
                  borderColor: isHovered ? product.badgeColor : "rgba(255,255,255,0.2)",
                  color: isHovered ? "#fff" : "rgba(255,255,255,0.8)",
                  background: isHovered ? product.badgeColor : "transparent",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Add to Cart
              </motion.button>
            </div>
          </div>
        </div>

        {/* Shine effect on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-700 pointer-events-none z-20"
          style={{
            background:
              "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)",
            opacity: isHovered ? 1 : 0,
          }}
        />
      </div>
    </motion.div>
  );
}

/* Floating 3D shapes background */
function FloatingShapes() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Sphere 1 */}
      <motion.div
        className="absolute w-20 h-20 rounded-full"
        style={{
          top: "15%",
          left: "8%",
          background:
            "radial-gradient(circle at 30% 30%, rgba(212,168,83,0.15), rgba(212,168,83,0.02))",
          border: "1px solid rgba(212,168,83,0.1)",
        }}
        animate={{
          y: [0, -30, 0],
          x: [0, 15, 0],
          rotateZ: [0, 180, 360],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Sphere 2 */}
      <motion.div
        className="absolute w-14 h-14 rounded-full"
        style={{
          bottom: "20%",
          right: "12%",
          background:
            "radial-gradient(circle at 30% 30%, rgba(107,158,58,0.15), rgba(107,158,58,0.02))",
          border: "1px solid rgba(107,158,58,0.1)",
        }}
        animate={{
          y: [0, 25, 0],
          x: [0, -20, 0],
          rotateZ: [0, -180, -360],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Cube-like shape (rotated square) */}
      <motion.div
        className="absolute w-16 h-16"
        style={{
          top: "60%",
          left: "5%",
          background:
            "linear-gradient(135deg, rgba(232,93,58,0.08), rgba(232,93,58,0.02))",
          border: "1px solid rgba(232,93,58,0.08)",
          borderRadius: "6px",
        }}
        animate={{
          rotate: [45, 135, 225, 315, 405],
          y: [0, -20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Diamond */}
      <motion.div
        className="absolute w-12 h-12"
        style={{
          top: "25%",
          right: "6%",
          background:
            "linear-gradient(135deg, rgba(139,106,184,0.1), rgba(139,106,184,0.02))",
          border: "1px solid rgba(139,106,184,0.08)",
          borderRadius: "4px",
        }}
        animate={{
          rotate: [45, -45, 45],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Ambient particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            top: `${10 + Math.random() * 80}%`,
            left: `${5 + Math.random() * 90}%`,
            background: `rgba(${150 + Math.random() * 100}, ${150 + Math.random() * 100}, ${100 + Math.random() * 50}, 0.3)`,
          }}
          animate={{
            y: [0, -15 + Math.random() * 30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function VERABestSellersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.15 });

  useEffect(() => {
    if (!headerRef.current) return;
    // Subtle parallax for header text
    const handleScroll = () => {
      if (!headerRef.current || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / rect.height + 0.5));
      headerRef.current.style.transform = `translateY(${progress * -30}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vera-bestsellers"
      className="relative py-20 md:py-32 lg:py-40 overflow-hidden"
      style={{
        background:
          "linear-gradient(170deg, hsl(153 45% 10%) 0%, hsl(153 37% 15%) 40%, hsl(153 30% 12%) 100%)",
      }}
    >
      {/* Floating 3D shapes */}
      <FloatingShapes />

      {/* Subtle radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(212,168,83,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-amber-400/80">
            Our Collection
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
            Best
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #D4A853, #F0D78C, #D4A853)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Sellers
            </span>
          </h2>
          <p className="mt-6 max-w-lg mx-auto text-base md:text-lg text-white/50 leading-relaxed">
            Discover our most-loved flavors, crafted for the refined palate.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
          {products.map((product, i) => (
            <ProductCard3D
              key={product.name}
              product={product}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          className="text-center mt-14 md:mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.button
            className="px-10 py-4 rounded-full font-semibold text-sm uppercase tracking-[0.15em] relative overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #D4A853, #C49A3C)",
              color: "#fff",
              boxShadow: "0 15px 40px -10px rgba(212,168,83,0.3)",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 50px -10px rgba(212,168,83,0.5)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">View All Products</span>
            {/* Shimmer */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)",
                animation: "shimmer 2s linear infinite",
              }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
