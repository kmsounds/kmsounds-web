"use client";

import React, { useEffect, useState } from "react";

interface Snowflake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
  spin: number;
  type: 0 | 1 | 2; // 3 different intricate snowflake designs
}

interface Sparkle {
  id: number;
  topOffset: number;
  delay: number;
  size: number;
}

export default function FestiveOverlay() {
  const [flakes, setFlakes] = useState<Snowflake[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    // True intricate snowflake generators
    const generatedFlakes: Snowflake[] = Array.from({ length: 42 }, (_, i) => {
      const size = 7 + Math.random() * 15; 
      const duration = 12 + Math.random() * 10; // 12s - 22s smooth slow drift
      const delay = -(Math.random() * 20);
      const opacity = 0.35 + Math.random() * 0.55;
      const drift = -35 + Math.random() * 70;
      const spin = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360);
      const type = (i % 3) as 0 | 1 | 2;

      return {
        id: i,
        left: Math.random() * 100,
        size,
        duration,
        delay,
        opacity,
        drift,
        spin,
        type,
      };
    });

    const generatedSparkles: Sparkle[] = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      topOffset: -12 + Math.random() * 24,
      delay: i * 0.12,
      size: 2.5 + Math.random() * 3.5,
    }));

    setFlakes(generatedFlakes);
    setSparkles(generatedSparkles);
  }, []);

  if (flakes.length === 0) return null;

  return (
    <>
      <style>{`
        @keyframes intricateSnowFall {
          0% {
            transform: translate3d(0, -25px, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(var(--snow-drift, 20px), 50vh, 0) rotate(var(--snow-spin-half, 180deg));
          }
          100% {
            transform: translate3d(calc(var(--snow-drift, 20px) * -0.5), 105vh, 0) rotate(var(--snow-spin, 360deg));
          }
        }

        .intricate-snowflake {
          animation-name: intricateSnowFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        /* 15s total loop: ~5.5s smooth wave flight across, ~9.5s pause off-screen */
        @keyframes santaCinematicFlight {
          0% {
            transform: translate3d(-350px, 20px, 0) rotate(-4deg);
            opacity: 0;
          }
          3% {
            opacity: 1;
          }
          14% {
            transform: translate3d(22vw, -12px, 0) rotate(2deg);
          }
          22% {
            transform: translate3d(50vw, 16px, 0) rotate(-3deg);
          }
          30% {
            transform: translate3d(78vw, -14px, 0) rotate(3deg);
          }
          36% {
            opacity: 1;
          }
          38%,
          100% {
            transform: translate3d(calc(100vw + 350px), 8px, 0) rotate(-2deg);
            opacity: 0;
          }
        }

        .cinematic-santa-sleigh {
          animation: santaCinematicFlight 15s ease-in-out infinite;
          will-change: transform, opacity;
        }

        @keyframes sparkleMagic {
          0%, 100% {
            transform: scale(0.3);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.3);
            opacity: 1;
            filter: drop-shadow(0 0 5px #fde68a);
          }
        }

        .santa-magic-sparkle {
          animation: sparkleMagic 0.8s ease-in-out infinite;
        }

        @keyframes gallopFront {
          0%, 100% { transform: translateY(0) rotate(1deg); }
          50% { transform: translateY(-4px) rotate(-3deg); }
        }
        @keyframes gallopBack {
          0%, 100% { transform: translateY(-2px) rotate(-3deg); }
          50% { transform: translateY(2px) rotate(2deg); }
        }

        .reindeer-front {
          animation: gallopFront 0.7s ease-in-out infinite;
        }
        .reindeer-back {
          animation: gallopBack 0.7s ease-in-out infinite;
        }

        @keyframes rudolphNoseGlow {
          0%, 100% { filter: drop-shadow(0 0 4px #ef4444); r: 2.2px; }
          50% { filter: drop-shadow(0 0 12px #ff3b30) drop-shadow(0 0 4px #f87171); r: 3.4px; }
        }
        .rudolph-glow {
          animation: rudolphNoseGlow 0.9s ease-in-out infinite;
        }

        @keyframes santaWave {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-12deg); }
        }
        .santa-arm {
          transform-origin: 55px 19px;
          animation: santaWave 1.2s ease-in-out infinite;
        }
      `}</style>

      <div
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none overflow-hidden select-none"
      >
        {/* Real Vector Snowflake Layer */}
        {flakes.map((flake) => (
          <svg
            key={flake.id}
            viewBox="0 0 24 24"
            style={
              {
                left: `${flake.left}%`,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
                "--snow-drift": `${flake.drift}px`,
                "--snow-spin": `${flake.spin}deg`,
                "--snow-spin-half": `${flake.spin / 2}deg`,
              } as React.CSSProperties
            }
            className="intricate-snowflake absolute -top-6 text-white drop-shadow-[0_1px_4px_rgba(255,255,255,0.4)]"
            fill="currentColor"
          >
            {flake.type === 0 ? (
              // Snowflake Design 1
              <path d="M12 2a1 1 0 0 1 1 1v3.17l2.09-1.2a1 1 0 1 1 1 1.73L14 7.83V10h2.17l1.13-2.09a1 1 0 1 1 1.73 1L17.83 11H21a1 1 0 0 1 0 2h-3.17l1.2 2.09a1 1 0 1 1-1.73 1L16.17 14H14v2.17l2.09 1.13a1 1 0 1 1-1 1.73L13 17.83V21a1 1 0 0 1-2 0v-3.17l-2.09 1.2a1 1 0 1 1-1-1.73L10 16.17V14H7.83l-1.13 2.09a1 1 0 1 1-1.73-1L6.17 13H3a1 1 0 0 1 0-2h3.17l-1.2-2.09a1 1 0 1 1 1.73-1L7.83 10H10V7.83L7.91 6.7a1 1 0 1 1 1-1.73L11 6.17V3a1 1 0 0 1 1-1z" />
            ) : flake.type === 1 ? (
              // Snowflake Design 2 (6-pointed crystal)
              <path d="M12 1a1 1 0 0 1 1 1v3.58l2.29-1.32.71-1.22a1 1 0 1 1 1.73 1l-.71 1.22 2.29-1.32a1 1 0 1 1 1 1.73l-2.29 1.32 1.5 2.6a1 1 0 0 1-1.73 1l-1.5-2.6L14 9.17v2.83h3.29l1.5-2.6a1 1 0 1 1 1.73 1l-1.5 2.6H22a1 1 0 0 1 0 2h-3l1.5 2.6a1 1 0 1 1-1.73 1l-1.5-2.6H14v2.83l1.5 2.6a1 1 0 1 1 1.73 1l-1.5-2.6 2.29 1.32a1 1 0 1 1-1 1.73l-2.29-1.32.71 1.22a1 1 0 1 1-1.73 1l-.71-1.22-2.29 1.32a1 1 0 1 1-1-1.73l2.29-1.32-1.5-2.6a1 1 0 1 1 1.73-1l1.5 2.6L10 14.83v-2.83H6.71l-1.5 2.6a1 1 0 1 1-1.73-1l1.5-2.6H2a1 1 0 0 1 0-2h3l-1.5-2.6a1 1 0 1 1 1.73-1l1.5 2.6H10V9.17l-1.5-2.6a1 1 0 1 1-1.73-1l1.5 2.6-2.29-1.32a1 1 0 1 1 1-1.73l2.29 1.32-.71-1.22a1 1 0 1 1 1.73-1l.71 1.22 2.29-1.32a1 1 0 0 1 1 1z" />
            ) : (
              // Snowflake Design 3 (Intricate star)
              <path d="M12 3a1 1 0 0 1 1 1v2.5l1.77-1.77a1 1 0 1 1 1.41 1.41L14.41 8H16.5l1.77-1.77a1 1 0 0 1 1.41 1.41L18 9.41V11.5l2.12-2.12a1 1 0 0 1 1.41 1.41L19.41 13H20a1 1 0 0 1 0 2h-.59l2.12 2.12a1 1 0 0 1-1.41 1.41L18 16.41v2.09l1.77 1.77a1 1 0 1 1-1.41 1.41L16.5 20h-2.09l1.77 1.77a1 1 0 0 1-1.41 1.41L13 18.41V21a1 1 0 0 1-2 0v-2.59l-1.77 1.77a1 1 0 0 1-1.41-1.41L9.59 17H7.5l-1.77 1.77a1 1 0 1 1-1.41-1.41L6 15.59V13.5l-2.12 2.12a1 1 0 0 1-1.41-1.41L4.59 12H4a1 1 0 0 1 0-2h.59L2.47 7.88a1 1 0 1 1 1.41-1.41L6 8.59V6.5L4.23 4.73A1 1 0 1 1 5.64 3.32L7.41 5.09H9.5L7.73 3.32A1 1 0 1 1 9.14 1.91L11 3.77V3a1 1 0 0 1 1-1z" />
            )}
          </svg>
        ))}

        {/* Cinematic Santa & Reindeer Sleigh */}
        <div className="cinematic-santa-sleigh absolute top-14 md:top-20 left-0 flex items-center">
          {/* Glowing Magic Sparkle Trail */}
          <div className="relative mr-2 w-28 md:w-36 h-12 flex items-center">
            <div className="w-full h-[3px] rounded-full bg-gradient-to-r from-transparent via-cyan-400/30 to-amber-200/90 blur-[1px]" />
            {sparkles.map((sp, idx) => (
              <span
                key={sp.id}
                style={{
                  left: `${idx * 8}%`,
                  top: `calc(50% + ${sp.topOffset}px)`,
                  width: `${sp.size}px`,
                  height: `${sp.size}px`,
                  animationDelay: `${sp.delay}s`,
                }}
                className="santa-magic-sparkle absolute rounded-full bg-amber-100 shadow-[0_0_8px_#fde68a,0_0_2px_#fff]"
              />
            ))}
          </div>

          {/* Fully Detailed Vector Sleigh Scene */}
          <svg
            viewBox="0 0 280 75"
            className="w-48 md:w-64 h-auto drop-shadow-[0_6px_18px_rgba(239,68,68,0.35)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Golden Reins connecting Sleigh to Reindeers */}
            <path
              d="M62 33 Q120 44 192 34"
              stroke="#FBBF24"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="2 2"
            />
            <path
              d="M62 36 Q115 48 185 37"
              stroke="#F59E0B"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Sleigh Runners (Gold ornamental curves) */}
            <path
              d="M12 60 L78 60 C88 60, 93 54, 93 47 C93 40, 89 39, 86 39"
              stroke="#FBBF24"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M22 51 L22 60 M52 51 L52 60 M74 48 L74 60" stroke="#FBBF24" strokeWidth="2.2" />

            {/* Sleigh Body (Crimson, Gold Trim & Holiday Star) */}
            <path
              d="M10 49 C22 49, 32 37, 48 37 L80 37 C86 37, 88 42, 82 48 L73 54 L18 54 C13 54, 8 51, 10 49 Z"
              fill="#B91C1C"
              stroke="#FDE68A"
              strokeWidth="1.5"
            />
            {/* Sleigh Gold Pattern */}
            <path d="M22 46 Q45 42 72 46" stroke="#FBBF24" strokeWidth="1.8" fill="none" />
            <polygon points="46,43 49,46 45,47 43,45" fill="#FDE68A" />

            {/* Sack of Gifts with Ribbon */}
            <path d="M24 37 C24 25, 42 25, 42 37 Z" fill="#15803D" stroke="#166534" strokeWidth="1" />
            <path d="M28 32 C30 20, 36 20, 38 32 Z" fill="#0369A1" />
            <path d="M22 34 L42 34" stroke="#EF4444" strokeWidth="2.5" />
            <circle cx="32" cy="27" r="4" fill="#B45309" />

            {/* Santa Claus */}
            <g>
              {/* Body */}
              <path d="M52 38 L54 22 C55 18, 67 18, 68 22 L70 38 Z" fill="#DC2626" />
              <path d="M54 28 H68" stroke="#1E293B" strokeWidth="2.5" />
              <rect x="59" y="26.5" width="4" height="4.5" rx="0.5" fill="#FBBF24" />
              {/* White Trim */}
              <path d="M52 38 H70" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
              {/* Santa Head & Beard */}
              <circle cx="61.5" cy="16" r="5" fill="#FEE2E2" />
              <path d="M57 17 C57 23, 66 23, 66 17 Z" fill="#F8FAFC" /> {/* Beard */}
              <path d="M59 14.5 Q62 13 64 14.5" stroke="#FCA5A5" strokeWidth="1.5" /> {/* Mustache */}
              <circle cx="61" cy="14.5" r="0.8" fill="#1E293B" /> {/* Eye */}
              {/* Santa Hat */}
              <path d="M56 13.5 Q61 2 64 6" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
              <rect x="56" y="11.5" width="9" height="2.5" rx="1.2" fill="#F8FAFC" />
              <circle cx="64" cy="5.5" r="2.2" fill="#F8FAFC" />
              {/* Waving Arm (Santa Waving) */}
              <g className="santa-arm">
                <path d="M56 22 L45 15" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="44.5" cy="14.5" r="2.2" fill="#F8FAFC" />
              </g>
            </g>

            {/* REINDEER 2 (Back Reindeer - Galloping naturally behind) */}
            <g className="reindeer-back" transform="translate(132, 16)">
              {/* Legs */}
              <path d="M7 23 L2 35 M11 23 L9 35" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M21 23 L18 35 M24 23 L26 34" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
              {/* Body */}
              <ellipse cx="16" cy="18" rx="13" ry="6.5" fill="#92400E" />
              <path d="M21 16 L29 10" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
              <circle cx="28" cy="10" r="5" fill="#92400E" />
              {/* Antlers */}
              <path d="M27 6 L23 -1 M27 6 L30 -2 M25 2 L22 1 M29 2 L31 1" stroke="#FBBF24" strokeWidth="1.6" strokeLinecap="round" />
              {/* Ear / Tail */}
              <path d="M5 15 L2 11" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
              <path d="M25 8 L22 7" stroke="#92400E" strokeWidth="1.5" />
              {/* Harness */}
              <circle cx="16" cy="18" r="3.5" stroke="#EF4444" strokeWidth="1.2" fill="none" />
            </g>

            {/* REINDEER 1 (Front Reindeer - Rudolph Leading clearly in front!) */}
            <g className="reindeer-front" transform="translate(195, 12)">
              {/* Legs in full gallop */}
              <path d="M6 24 L1 36 M11 24 L8 36" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M22 24 L20 36 M25 24 L28 34" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
              {/* Body */}
              <ellipse cx="16" cy="18" rx="14" ry="7" fill="#B45309" />
              {/* Neck & Head */}
              <path d="M21 16 L31 10" stroke="#B45309" strokeWidth="6.5" strokeLinecap="round" />
              <circle cx="30" cy="10" r="5.2" fill="#B45309" />
              {/* Detailed Gold Antlers */}
              <path d="M29 6 L25 -2 M29 6 L32 -3 M27 2 L23 1 M31 2 L33 1" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
              {/* Rudolph's Glowing Red Nose */}
              <circle cx="35" cy="10" r="2.8" fill="#EF4444" className="rudolph-glow" />
              {/* Harness with Little Bell */}
              <circle cx="16" cy="18" r="4" stroke="#EF4444" strokeWidth="1.4" fill="none" />
              <circle cx="16" cy="22" r="1.5" fill="#FBBF24" />
              {/* Tail & Ear */}
              <path d="M4 14 L1 10" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
              <path d="M26 8 L23 6" stroke="#B45309" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}