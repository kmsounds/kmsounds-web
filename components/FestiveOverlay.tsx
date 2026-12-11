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
  type: 0 | 1 | 2;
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
    const generatedFlakes: Snowflake[] = Array.from({ length: 38 }, (_, i) => {
      const size = 7 + Math.random() * 14; // 7px - 21px
      const duration = 12 + Math.random() * 10; // 12s - 22s
      const delay = -(Math.random() * 20);
      const opacity = 0.35 + Math.random() * 0.5;
      const drift = -32 + Math.random() * 64;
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

    const generatedSparkles: Sparkle[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      topOffset: -10 + Math.random() * 20,
      delay: i * 0.12,
      size: 2.5 + Math.random() * 3,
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
            transform: translate3d(0, -24px, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(var(--snow-drift, 18px), 50vh, 0) rotate(var(--snow-spin-half, 180deg));
          }
          100% {
            transform: translate3d(calc(var(--snow-drift, 18px) * -0.5), 105vh, 0) rotate(var(--snow-spin, 360deg));
          }
        }

        .intricate-snowflake {
          animation-name: intricateSnowFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        /* 15s total loop: ~5.5s smooth flight across, ~9.5s pause off-screen */
        @keyframes santaCinematicFlight {
          0% {
            transform: translate3d(-340px, 18px, 0) rotate(-3deg);
            opacity: 0;
          }
          4% {
            opacity: 1;
          }
          14% {
            transform: translate3d(22vw, -10px, 0) rotate(2deg);
          }
          22% {
            transform: translate3d(50vw, 14px, 0) rotate(-2deg);
          }
          30% {
            transform: translate3d(78vw, -12px, 0) rotate(2deg);
          }
          35% {
            opacity: 1;
          }
          38%,
          100% {
            transform: translate3d(calc(100vw + 340px), 8px, 0) rotate(-2deg);
            opacity: 0;
          }
        }

        .cinematic-santa-sleigh {
          animation: santaCinematicFlight 15s ease-in-out infinite;
          will-change: transform, opacity;
        }

        @keyframes sparkleMagic {
          0%, 100% {
            transform: scale(0.35);
            opacity: 0.25;
          }
          50% {
            transform: scale(1.25);
            opacity: 1;
          }
        }

        .santa-magic-sparkle {
          animation: sparkleMagic 0.85s ease-in-out infinite;
          will-change: transform, opacity;
        }

        @keyframes gallopBounceA {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-3px) rotate(-2.5deg);
          }
        }

        @keyframes gallopBounceB {
          0%, 100% {
            transform: translateY(-2.5px) rotate(-2deg);
          }
          50% {
            transform: translateY(1.5px) rotate(1.5deg);
          }
        }

        .reindeer-gallop-a {
          transform-box: fill-box;
          transform-origin: center;
          animation: gallopBounceA 0.65s ease-in-out infinite;
          will-change: transform;
        }

        .reindeer-gallop-b {
          transform-box: fill-box;
          transform-origin: center;
          animation: gallopBounceB 0.65s ease-in-out infinite;
          will-change: transform;
        }

        @keyframes santaWaveArm {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(-10deg);
          }
        }

        .santa-waving-arm {
          transform-box: fill-box;
          transform-origin: right bottom;
          animation: santaWaveArm 1.1s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>

      <div
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none overflow-hidden select-none"
      >
        {/* Snowflakes Layer */}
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
              <path d="M12 2a1 1 0 0 1 1 1v3.17l2.09-1.2a1 1 0 1 1 1 1.73L14 7.83V10h2.17l1.13-2.09a1 1 0 1 1 1.73 1L17.83 11H21a1 1 0 0 1 0 2h-3.17l1.2 2.09a1 1 0 1 1-1.73 1L16.17 14H14v2.17l2.09 1.13a1 1 0 1 1-1 1.73L13 17.83V21a1 1 0 0 1-2 0v-3.17l-2.09 1.2a1 1 0 1 1-1-1.73L10 16.17V14H7.83l-1.13 2.09a1 1 0 1 1-1.73-1L6.17 13H3a1 1 0 0 1 0-2h3.17l-1.2-2.09a1 1 0 1 1 1.73-1L7.83 10H10V7.83L7.91 6.7a1 1 0 1 1 1-1.73L11 6.17V3a1 1 0 0 1 1-1z" />
            ) : flake.type === 1 ? (
              <path d="M12 1a1 1 0 0 1 1 1v3.58l2.29-1.32.71-1.22a1 1 0 1 1 1.73 1l-.71 1.22 2.29-1.32a1 1 0 1 1 1 1.73l-2.29 1.32 1.5 2.6a1 1 0 0 1-1.73 1l-1.5-2.6L14 9.17v2.83h3.29l1.5-2.6a1 1 0 1 1 1.73 1l-1.5 2.6H22a1 1 0 0 1 0 2h-3l1.5 2.6a1 1 0 1 1-1.73 1l-1.5-2.6H14v2.83l1.5 2.6a1 1 0 1 1 1.73 1l-1.5-2.6 2.29 1.32a1 1 0 1 1-1 1.73l-2.29-1.32.71 1.22a1 1 0 1 1-1.73 1l-.71-1.22-2.29 1.32a1 1 0 1 1-1-1.73l2.29-1.32-1.5-2.6a1 1 0 1 1 1.73-1l1.5 2.6L10 14.83v-2.83H6.71l-1.5 2.6a1 1 0 1 1-1.73-1l1.5-2.6H2a1 1 0 0 1 0-2h3l-1.5-2.6a1 1 0 1 1 1.73-1l1.5 2.6H10V9.17l-1.5-2.6a1 1 0 1 1-1.73-1l1.5 2.6-2.29-1.32a1 1 0 1 1 1-1.73l2.29 1.32-.71-1.22a1 1 0 1 1 1.73-1l.71 1.22 2.29-1.32a1 1 0 0 1 1 1z" />
            ) : (
              <path d="M12 3a1 1 0 0 1 1 1v2.5l1.77-1.77a1 1 0 1 1 1.41 1.41L14.41 8H16.5l1.77-1.77a1 1 0 0 1 1.41 1.41L18 9.41V11.5l2.12-2.12a1 1 0 0 1 1.41 1.41L19.41 13H20a1 1 0 0 1 0 2h-.59l2.12 2.12a1 1 0 0 1-1.41 1.41L18 16.41v2.09l1.77 1.77a1 1 0 1 1-1.41 1.41L16.5 20h-2.09l1.77 1.77a1 1 0 0 1-1.41 1.41L13 18.41V21a1 1 0 0 1-2 0v-2.59l-1.77 1.77a1 1 0 0 1-1.41-1.41L9.59 17H7.5l-1.77 1.77a1 1 0 1 1-1.41-1.41L6 15.59V13.5l-2.12 2.12a1 1 0 0 1-1.41-1.41L4.59 12H4a1 1 0 0 1 0-2h.59L2.47 7.88a1 1 0 1 1 1.41-1.41L6 8.59V6.5L4.23 4.73A1 1 0 1 1 5.64 3.32L7.41 5.09H9.5L7.73 3.32A1 1 0 1 1 9.14 1.91L11 3.77V3a1 1 0 0 1 1-1z" />
            )}
          </svg>
        ))}

        {/* Santa & Reindeer Sleigh */}
        <div className="cinematic-santa-sleigh absolute top-14 md:top-20 left-0 flex items-center">
          {/* Magic Sparkle Trail */}
          <div className="relative mr-2 w-24 md:w-32 h-11 flex items-center">
            <div className="w-full h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-300/35 to-amber-200/85" />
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
                className="santa-magic-sparkle absolute rounded-full bg-amber-100 shadow-[0_0_6px_#fde68a]"
              />
            ))}
          </div>

          {/* Vector Sleigh, Santa & Reindeer */}
          <svg
            viewBox="0 0 280 76"
            className="w-48 md:w-64 h-auto drop-shadow-[0_6px_16px_rgba(239,68,68,0.3)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Reins */}
            <path
              d="M66 34 Q122 44 196 34"
              stroke="#FBBF24"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="2 2"
            />
            <path
              d="M66 37 Q118 48 188 37"
              stroke="#F59E0B"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Sleigh Runner */}
            <path
              d="M12 61 L78 61 C88 61, 93 55, 93 48 C93 41, 89 40, 86 40"
              stroke="#FBBF24"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M22 52 L22 61 M52 52 L52 61 M74 49 L74 61" stroke="#FBBF24" strokeWidth="2.2" />

            {/* Sleigh Body */}
            <path
              d="M10 50 C22 50, 32 38, 48 38 L80 38 C86 38, 88 43, 82 49 L73 55 L18 55 C13 55, 8 52, 10 50 Z"
              fill="#B91C1C"
              stroke="#FDE68A"
              strokeWidth="1.5"
            />
            <path d="M22 47 Q45 43 72 47" stroke="#FBBF24" strokeWidth="1.8" fill="none" />

            {/* Gift Boxes */}
            <path d="M24 38 C24 26, 42 26, 42 38 Z" fill="#15803D" stroke="#166534" strokeWidth="1" />
            <path d="M28 33 C30 21, 36 21, 38 33 Z" fill="#0369A1" />
            <path d="M22 35 L42 35" stroke="#EF4444" strokeWidth="2.5" />

            {/* Santa Claus */}
            <g transform="translate(52, 12)">
              <path d="M0 27 L2 11 C3 7, 15 7, 16 11 L18 27 Z" fill="#DC2626" />
              <path d="M2 17 H16" stroke="#1E293B" strokeWidth="2.5" />
              <rect x="7" y="15.5" width="4" height="4.5" rx="0.5" fill="#FBBF24" />
              <path d="M0 27 H18" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="9.5" cy="5" r="4.8" fill="#FEE2E2" />
              <path d="M5 6 C5 12, 14 12, 14 6 Z" fill="#F8FAFC" />
              <circle cx="9" cy="3.5" r="0.8" fill="#1E293B" />
              <path d="M4 2.5 Q9 -8 12 -4" stroke="#DC2626" strokeWidth="4.2" strokeLinecap="round" />
              <rect x="4" y="0.5" width="9" height="2.4" rx="1.2" fill="#F8FAFC" />
              <circle cx="12" cy="-4.5" r="2.1" fill="#F8FAFC" />
              <g className="santa-waving-arm">
                <path d="M4 11 L-7 4" stroke="#DC2626" strokeWidth="3.4" strokeLinecap="round" />
                <circle cx="-7.5" cy="3.5" r="2.1" fill="#F8FAFC" />
              </g>
            </g>

            {/* Reindeer 2 (Back Reindeer - position fixed on outer <g>, animation on inner <g>) */}
            <g transform="translate(132, 16)">
              <g className="reindeer-gallop-b">
                <path d="M7 23 L2 35 M11 23 L9 35" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M21 23 L18 35 M24 23 L26 34" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
                <ellipse cx="16" cy="18" rx="13" ry="6.5" fill="#92400E" />
                <path d="M21 16 L29 10" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
                <circle cx="28" cy="10" r="5" fill="#92400E" />
                <path d="M27 6 L23 -1 M27 6 L30 -2 M25 2 L22 1 M29 2 L31 1" stroke="#FBBF24" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M5 15 L2 11" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
                <circle cx="16" cy="18" r="3.5" stroke="#EF4444" strokeWidth="1.2" fill="none" />
              </g>
            </g>

            {/* Reindeer 1 (Front Rudolph - position fixed on outer <g>, animation on inner <g>) */}
            <g transform="translate(195, 12)">
              <g className="reindeer-gallop-a">
                <path d="M6 24 L1 36 M11 24 L8 36" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M22 24 L20 36 M25 24 L28 34" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
                <ellipse cx="16" cy="18" rx="14" ry="7" fill="#B45309" />
                <path d="M21 16 L31 10" stroke="#B45309" strokeWidth="6.5" strokeLinecap="round" />
                <circle cx="30" cy="10" r="5.2" fill="#B45309" />
                <path d="M29 6 L25 -2 M29 6 L32 -3 M27 2 L23 1 M31 2 L33 1" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="35" cy="10" r="2.7" fill="#EF4444" />
                <circle cx="16" cy="18" r="4" stroke="#EF4444" strokeWidth="1.4" fill="none" />
                <circle cx="16" cy="22" r="1.5" fill="#FBBF24" />
                <path d="M4 14 L1 10" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}