"use client";

import { useEffect, useState } from "react";

const Logo = ({ className = "" }: { className?: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg
        viewBox="0 0 200 60"
        className="w-full h-full transition-transform duration-500 ease-out"
        style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
      >
        {/* Background glow effect */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B7355" stopOpacity="0.8">
              <animate
                attributeName="stopColor"
                values="#8B7355;#A0826D;#8B7355"
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor="#6B5D52" stopOpacity="0.8">
              <animate
                attributeName="stopColor"
                values="#6B5D52;#8B7355;#6B5D52"
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
          </linearGradient>
          
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          {/* Seed shape */}
          <symbol id="seed" viewBox="0 0 10 10">
            <ellipse cx="5" cy="5" rx="4" ry="5" fill="currentColor"/>
          </symbol>
        </defs>

        {/* Decorative seed icons */}
        <g className="opacity-40">
          {/* Left seed */}
          <use href="#seed" x="5" y="25" width="8" height="10" className="text-forest-dark">
            <animate
              attributeName="opacity"
              values="0.3;0.6;0.3"
              dur="2s"
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-2; 0,0"
              dur="2s"
              repeatCount="indefinite"
            />
          </use>

          {/* Right seed */}
          <use href="#seed" x="187" y="25" width="8" height="10" className="text-forest-dark">
            <animate
              attributeName="opacity"
              values="0.3;0.6;0.3"
              dur="2s"
              begin="1s"
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-2; 0,0"
              dur="2s"
              begin="1s"
              repeatCount="indefinite"
            />
          </use>
        </g>

        {/* Main NUPY text */}
        <text
          x="100"
          y="40"
          textAnchor="middle"
          className="font-serif font-bold"
          style={{
            fontSize: '38px',
            letterSpacing: '4px',
            fill: 'url(#logoGradient)',
            filter: 'url(#glow)'
          }}
        >
          <tspan>
            N
            <animate
              attributeName="y"
              values="40;38;40"
              dur="2s"
              repeatCount="indefinite"
            />
          </tspan>
          <tspan>
            U
            <animate
              attributeName="y"
              values="40;38;40"
              dur="2s"
              begin="0.2s"
              repeatCount="indefinite"
            />
          </tspan>
          <tspan>
            P
            <animate
              attributeName="y"
              values="40;38;40"
              dur="2s"
              begin="0.4s"
              repeatCount="indefinite"
            />
          </tspan>
          <tspan>
            Y
            <animate
              attributeName="y"
              values="40;38;40"
              dur="2s"
              begin="0.6s"
              repeatCount="indefinite"
            />
          </tspan>
        </text>

        {/* Tagline */}
        <text
          x="100"
          y="52"
          textAnchor="middle"
          className="text-forest-dark opacity-60"
          style={{
            fontSize: '6px',
            letterSpacing: '2px',
            fontWeight: '600'
          }}
        >
          MAKHANA PREMIUM
        </text>

        {/* Underline decoration */}
        <line
          x1="60"
          y1="45"
          x2="140"
          y2="45"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-forest-dark opacity-30"
        >
          <animate
            attributeName="x1"
            values="60;65;60"
            dur="3s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="x2"
            values="140;135;140"
            dur="3s"
            repeatCount="indefinite"
          />
        </line>
      </svg>
    </div>
  );
};

export default Logo;
