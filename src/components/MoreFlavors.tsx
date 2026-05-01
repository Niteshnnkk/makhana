"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import flavorSalt from "@/assets/flavor-salt.png";
import flavorPeri from "@/assets/flavor-peri.png";
import flavorCheese from "@/assets/flavor-cheese.png";
import flavorHerbs from "@/assets/flavor-herbs.png";

/**
 * Flavors showcase with circular product images and bold sans-serif headers.
 * Matches the More Nutrition "Chunky Flavour" section style.
 */

const flavors = [
  {
    img: flavorSalt,
    name: "Himalayan Salt",
    subtitle: "Himalayan Salt",
    price: "€4.99",
    badgeColor: "#8FB781",
    badge: "Best Seller",
    bgGradient: "linear-gradient(135deg, #FFF8E7, #F0E6CC)",
  },
  {
    img: flavorPeri,
    name: "Peri Peri",
    subtitle: "Spicy & Bold",
    price: "€4.99",
    badgeColor: "#E85D3A",
    badge: "Spicy",
    bgGradient: "linear-gradient(135deg, #FFF0EC, #FFE0D5)",
  },
  {
    img: flavorCheese,
    name: "Cheese",
    subtitle: "Creamy & Savory",
    price: "€4.99",
    badgeColor: "#6BB83A",
    badge: "New",
    bgGradient: "linear-gradient(135deg, #F0FFF0, #E0F5E0)",
  },
  {
    img: flavorHerbs,
    name: "Herbs",
    subtitle: "Aromatic & Fresh",
    price: "€4.99",
    badgeColor: "#C1D4B6",
    badge: "Popular",
    bgGradient: "linear-gradient(135deg, #F5F0FF, #EAE0FF)",
  },
];

export default function MoreFlavors() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-20 md:py-32 lg:py-40 bg-[#e8ebe4] overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-[#8FB781] block mb-3">
            Taste the difference
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-black leading-tight uppercase text-[#1e441d]">
            Our Flavors
          </h2>
          <p className="mt-3 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-muted-foreground/50">
            4 Unique Flavors
          </p>
        </motion.div>

        {/* Flavors grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
          {flavors.map((flavor, i) => (
            <motion.div
              key={flavor.name}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-border/50 shadow-card hover:shadow-premium transition-all duration-500">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span
                    className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider text-white"
                    style={{ background: flavor.badgeColor }}
                  >
                    {flavor.badge}
                  </span>
                </div>

                {/* Circular product image */}
                <div className="relative pt-8 pb-6 px-6 flex justify-center">
                  {/* Circular backdrop */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 sm:w-40 sm:h-40 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: flavor.bgGradient }}
                  />
                  {/* Glow */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                    style={{ background: flavor.badgeColor }}
                  />
                  <motion.img
                    src={flavor.img.src}
                    alt={flavor.name}
                    className="relative z-10 w-28 h-40 sm:w-32 sm:h-44 md:w-36 md:h-48 object-contain"
                    whileHover={{ y: -10, scale: 1.05, rotate: 3 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Info */}
                <div className="px-5 pb-5 text-center">
                  <h3 className="text-base sm:text-lg font-sans font-black uppercase text-foreground mb-0.5">
                    {flavor.name}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mb-4">
                    {flavor.subtitle}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-lg font-black"
                      style={{
                        background: "linear-gradient(135deg, #8FB781, #6BB83A)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {flavor.price}
                    </span>
                    <motion.button
                      className="px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-wider text-white transition-all duration-300"
                      style={{
                        background: "linear-gradient(135deg, #8FB781, #6BB83A)",
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Buy Now
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
