"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/**
 * Reviews section with customer testimonials in a grid.
 * Matches More Nutrition "don't take our word for it" layout.
 */

const reviews = [
  {
    title: "Best matcha ever!",
    text: "I bought one pack and immediately reordered four more. Incredible!",
    author: "Marie L.",
    rating: 5,
  },
  {
    title: "Super delicious!",
    text: "Super delicious with some oat milk. The perfect start to my day.",
    author: "Pierre D.",
    rating: 5,
  },
  {
    title: "Highly addictive 🙈",
    text: "This matcha is so addictive! Creamy texture, delicate flavor.",
    author: "Sophie M.",
    rating: 5,
  },
  {
    title: "The best Matcha",
    text: "This matcha is naturally flavorful with zero crash. Perfect.",
    author: "Julien R.",
    rating: 5,
  },
  {
    title: "Highly recommended!",
    text: "Very tasty, no clumps, perfectly smooth. I recommend it!",
    author: "Camille B.",
    rating: 5,
  },
  {
    title: "My favorite 😌",
    text: "My favorite morning ritual. I look forward to it every day.",
    author: "Lucas T.",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} className="w-3.5 h-3.5" fill="#8FB781" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function MoreReviews() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden"
      style={{
        background: "linear-gradient(170deg, #f2f4ef 0%, #e8ebe4 100%)",
      }}
    >
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-[#8FB781] block mb-3">
            Don't just take our word for it
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-black uppercase text-[#1e441d]">
            What they think
          </h2>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {reviews.map((review, i) => (
            <motion.div
              key={review.title}
              className="group p-5 sm:p-6 rounded-2xl border border-border/60 bg-white hover:shadow-card transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <StarRating count={review.rating} />
              <h3 className="text-sm sm:text-base font-sans font-black text-foreground mt-3 mb-2">
                {review.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-accent/70">
                — {review.author}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
