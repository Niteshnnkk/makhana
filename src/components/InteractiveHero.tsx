"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import makhanaSingle from "@/assets/makhana-single.png";

const InteractiveHero = () => {
  const container = useRef<HTMLElement>(null);
  const bgBihar = useRef<HTMLImageElement>(null);
  const textBihar = useRef<HTMLDivElement>(null);

  const seedling = useRef<HTMLImageElement>(null);
  const textSeedling = useRef<HTMLDivElement>(null);

  const makhanaPopped = useRef<HTMLImageElement>(null);
  const particlesRef = useRef<(HTMLDivElement | null)[]>([]);

  const nutrientsRef = useRef<(HTMLDivElement | null)[]>([]);

  const flyingMakhanasRef = useRef<(HTMLImageElement | null)[]>([]);
  const packet = useRef<HTMLImageElement>(null);
  const bgFrance = useRef<HTMLImageElement>(null);
  const textFrance = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Master timeline, loops infinitely
    const tl = gsap.timeline({ repeat: -1 });

    // --- INITIAL STATES (to prevent layout flashes before animation starts) ---
    gsap.set(bgBihar.current, { scale: 1, opacity: 1, filter: "blur(0px)" });
    gsap.set(textBihar.current, { opacity: 0, y: 80, scale: 0.8, filter: "blur(10px)" });

    gsap.set(seedling.current, { scale: 0.05, y: window.innerHeight, opacity: 0, filter: "blur(10px)" });
    gsap.set(textSeedling.current, { opacity: 0, y: 50, scale: 0.5 });

    gsap.set(makhanaPopped.current, { scale: 0, opacity: 0, rotation: -180 });
    gsap.set(particlesRef.current, { scale: 1, opacity: 1, x: 0, y: 0 });

    gsap.set(nutrientsRef.current, { opacity: 0, scale: 0, y: 50 });

    gsap.set(flyingMakhanasRef.current, { opacity: 0, scale: 0 });
    gsap.set(packet.current, { opacity: 0, scale: 0.2, y: 200, rotation: 15 });

    gsap.set(bgFrance.current, { opacity: 0, scale: 1.5, filter: "blur(15px)" });
    gsap.set(textFrance.current, { opacity: 0, y: 50, filter: "blur(10px)", scale: 0.9 });

    // --- SCENE 1: BIHAR FIELDS ORGIN ---
    tl.to(textBihar.current, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 2, ease: "power4.out" }, 0.5)
      .to(bgBihar.current, { scale: 1.2, duration: 4, ease: "none" }, 0); // Background scales slowly to simulate drone forward movement

    // --- SCENE 2: SEEDLING EMERGES FROM THE FIELDS ---
    // The fields zoom hugely past the camera and blur out, while text disappears.
    tl.to(textBihar.current, { opacity: 0, scale: 3, filter: "blur(20px)", duration: 2, ease: "power3.in" }, 3)
      .to(bgBihar.current, { scale: 3, opacity: 0, filter: "blur(30px)", duration: 2.5, ease: "power2.inOut" }, 3)
      // Simultaneously, the seedling flies up into the frame
      .to(seedling.current, { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 2.5, ease: "expo.out" }, 3.2)
      .to(textSeedling.current, { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: "back.out(1.5)" }, 3.8)
      // Slight constant hovering growth for seedling
      .to(seedling.current, { scale: 1.1, rotation: 2, duration: 3, ease: "none" }, "-=1");

    // --- SCENE 3: MASSIVE BURST TO MAKHANA ---
    tl.to(textSeedling.current, { opacity: 0, y: -50, scale: 1.5, duration: 0.8, ease: "power3.in" }, "+=0") // Wait implicitly
      .to(seedling.current, { scale: 4, opacity: 0, filter: "blur(20px)", rotation: -15, duration: 1, ease: "power4.in" }, "-=0.5")
      
      // Makhana pops in dramatically
      .to(makhanaPopped.current, { scale: 1.2, opacity: 1, rotation: 10, duration: 1.5, ease: "elastic.out(1, 0.4)" }, "-=0.5")
      // Particles explosion
      .to(particlesRef.current, {
        x: (i) => Math.cos(i * (360 / 16) * Math.PI / 180) * (window.innerWidth < 768 ? 150 : 350),
        y: (i) => Math.sin(i * (360 / 16) * Math.PI / 180) * (window.innerWidth < 768 ? 150 : 350),
        opacity: 0,
        scale: 0.2,
        duration: 1.5,
        ease: "power3.out"
      }, "-=1.5")
      // Constant spinning/zooming
      .to(makhanaPopped.current, { scale: 1.3, rotation: 15, duration: 3, ease: "none" }, "-=1");

    // --- SCENE 4: NUTRIENTS SPRING OUT ---
    tl.to(nutrientsRef.current, { opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.15, ease: "back.out(1.7)" }, "-=2")
      // Give them a slight continuous floating motion
      .to(nutrientsRef.current, { y: "-=15", rotation: (i) => (i % 2 === 0 ? 5 : -5), duration: 2, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.1 }, "-=1")
      .to(makhanaPopped.current, { scale: 1.4, duration: 3, ease: "none" }, "-=2");

    // --- SCENE 5: MAKHAHNAS FLY TOGETHER INTO NUPY PACKET ---
    // Make nutrients fly at the screen
    tl.to(nutrientsRef.current, { opacity: 0, scale: 2.5, filter: "blur(10px)", duration: 1, stagger: 0.05, ease: "power3.in" }, "+=0")
      // Makhana shrinks rapidly
      .to(makhanaPopped.current, { scale: 0, opacity: 0, rotation: -90, filter: "blur(15px)", duration: 1.2, ease: "power4.in" }, "-=0.8")
      
      // Dozens of mini makhanas fly from nowhere to the center
      .fromTo(flyingMakhanasRef.current,
        {
          x: () => (Math.random() - 0.5) * window.innerWidth * 2,
          y: () => (Math.random() - 0.5) * window.innerHeight * 2,
          scale: () => Math.random() * 1.5 + 0.5,
          rotation: () => Math.random() * 360,
          opacity: 0
        },
        {
          opacity: 1,
          duration: 0.5,
          stagger: 0.02,
          ease: "none"
        }, "-=1")
      // They get sucked rapidly into the center
      .to(flyingMakhanasRef.current, {
        x: 0, y: 0, scale: 0, opacity: 0, rotation: 720,
        duration: 1.5,
        stagger: 0.03,
        ease: "power4.in"
      }, "-=0.5")

      // Right as they suck in, the packet blasts forward!
      .to(packet.current, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 2, ease: "elastic.out(1, 0.4)" }, "-=1")
      
      // And the France background fades and scales in behind it seamlessly
      .to(bgFrance.current, { opacity: 0.8, scale: 1, filter: "blur(0px)", duration: 2.5, ease: "power2.out" }, "-=2")
      .to(textFrance.current, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power3.out" }, "-=1.5")
      
      // Floating presence
      .to(packet.current, { y: -20, rotation: 2, duration: 4, ease: "sine.inOut", yoyo: true, repeat: 0 }, "-=1")
      .to(bgFrance.current, { scale: 1.05, duration: 4, ease: "none" }, "<");

    // --- END LOOP: FADE TO BLACK TO RESTART ---
    tl.to([packet.current, textFrance.current], { scale: 1.5, opacity: 0, filter: "blur(20px)", y: -100, duration: 2, ease: "power4.in" }, "+=0")
      .to(bgFrance.current, { opacity: 0, scale: 1.3, duration: 2, ease: "power3.in" }, "<");

    return () => {
      tl.kill();
    };
  }, []);

  const nutrientData = [
    { label: "Protein Rich", color: "border-amber-400 text-amber-200", pos: "top-[10%] left-[5%]" },
    { label: "High Fiber", color: "border-green-400 text-green-200", pos: "top-[15%] right-[5%]" },
    { label: "Antioxidants", color: "border-red-400 text-red-200", pos: "bottom-[15%] left-[10%]" },
    { label: "Calcium", color: "border-blue-400 text-blue-200", pos: "bottom-[10%] right-[10%]" },
  ];

  return (
    <section ref={container} className="relative h-[100svh] w-full overflow-hidden bg-black pb-10">
      {/* 
        We use raw un-animated elements because GSAP will control their styles completely. 
        All layers are stacked perfectly on top of each other holding their absolute center positions. 
      */}

      {/* Layer 0: Default Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0 pointer-events-none" />

      {/* Layer 1: Bihar Fields */}
      <img
        ref={bgBihar}
        src="/generated/bihar_makhana_fields.png"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-0"
        alt="Bihar Fields"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/80 z-0 pointer-events-none" />

      {/* Text for Bihar */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 flex-col px-4">
        <div ref={textBihar} className="text-center">
          <h1 className="text-6xl md:text-9xl font-serif font-bold text-amber-100 drop-shadow-[0_0_20px_rgba(251,191,36,0.8)]">
            Roots in Bihar
          </h1>
          <p className="mt-4 text-xl md:text-3xl text-amber-50/90 font-light tracking-widest uppercase shadow-black">
            The purest origin
          </p>
        </div>
      </div>

      {/* Layer 2: Seedling */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
        <div className="relative w-72 h-72 md:w-96 md:h-96">
          <img
            ref={seedling}
            src="/generated/makhana_seedling.png"
            className="w-full h-full object-cover rounded-full shadow-[0_0_60px_rgba(34,197,94,0.6)] border border-green-400/30"
            alt="Seedling"
          />
        </div>
        <div ref={textSeedling} className="absolute bottom-20 text-center">
           <h2 className="text-4xl text-green-200 font-serif drop-shadow-xl">The Seed Emerges</h2>
        </div>
      </div>

      {/* Burst Particles Container */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
        {[...Array(16)].map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              particlesRef.current[i] = el;
            }}
            className="absolute w-4 h-4 bg-amber-200 rounded-full shadow-[0_0_15px_rgba(255,255,255,1)]"
            style={{ opacity: 0 }} // Managed by GSAP
          />
        ))}
      </div>

      {/* Layer 3: Popped Makhana & Nutrients */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
        <img
          ref={makhanaPopped}
          src={makhanaSingle.src}
          className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_20px_60px_rgba(255,255,255,0.7)]"
          alt="Popped Makhana"
        />

        {/* Nutritional popups positioned around */}
        <div className="absolute inset-0 max-w-4xl max-h-[600px] m-auto relative pointer-events-none">
          {nutrientData.map((nutrient, i) => (
            <div
              key={i}
              ref={(el) => {
                nutrientsRef.current[i] = el;
              }}
              className={`absolute ${nutrient.pos} px-6 py-3 bg-black/50 backdrop-blur-xl rounded-2xl border-2 ${nutrient.color} shadow-2xl`}
            >
              <span className="text-xl font-bold uppercase tracking-widest whitespace-nowrap">
                {nutrient.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Layer 4: Flying Makhanas */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-40 overflow-visible">
        {[...Array(24)].map((_, i) => (
          <img
            key={i}
            ref={(el) => {
              flyingMakhanasRef.current[i] = el;
            }}
            src={makhanaSingle.src}
            className="absolute w-20 h-20 md:w-32 md:h-32 object-contain"
            alt=""
          />
        ))}
      </div>

      {/* Layer 5: Paris Background and Packet */}
      <img
        ref={bgFrance}
        src="/generated/france_night_party.png"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        alt="France Night Party"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-50">
        <img
          ref={packet}
          src="/generated/nupy_packet.png"
          className="w-[280px] h-[380px] md:w-[350px] md:h-[480px] object-cover rounded-[30px] border border-white/20 shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
          alt="Nupy Packet"
        />
        
        <div ref={textFrance} className="absolute bottom-16 text-center w-full px-4">
          <h2 className="text-5xl md:text-8xl font-serif font-bold text-amber-300 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            World Class
          </h2>
          <p className="mt-2 text-xl md:text-3xl text-white/90 drop-shadow-md tracking-wider uppercase font-light">
            Luxury in every bite
          </p>
        </div>
      </div>

    </section>
  );
};

export default InteractiveHero;

