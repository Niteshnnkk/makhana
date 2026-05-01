"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function RotatingCube() {
  const meshRef = useRef<THREE.Mesh>(null);
  const rotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const proxy = rotation.current;

    gsap.to(proxy, {
      x: Math.PI * 2,
      y: Math.PI * 4,
      ease: "none",
      scrollTrigger: {
        trigger: "#scroll-cube-section",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x = rotation.current.x;
      meshRef.current.rotation.y = rotation.current.y;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#6366f1" wireframe={false} />
    </mesh>
  );
}

export default function ScrollCube() {
  return (
    <section id="scroll-cube-section" style={{ height: "300vh", position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "#fff", marginBottom: "1rem", fontSize: "1.2rem" }}>
          Scroll karo cube rotate hoga ↓
        </p>
        <div style={{ width: "500px", height: "500px" }}>
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <RotatingCube />
          </Canvas>
        </div>
      </div>
    </section>
  );
}
