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
  layer: "far" | "mid" | "near";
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
    const generatedFlakes: Snowflake[] = Array.from({ length: 45 }, (_, i) => {
      const layer: "far" | "mid" | "near" =
        i % 4 === 0 ? "near" : i % 2 === 0 ? "mid" : "far";

      const size =
        layer === "near"
          ? 6 + Math.random() * 4
          : layer === "mid"
          ? 3.5 + Math.random() * 2.5
          : 2 + Math.random() * 1.5;

      const duration =
        layer === "near"
          ? 8 + Math.random() * 5
          : layer === "mid"
          ? 12 + Math.random() * 6
          : 16 + Math.random() * 8;

      const opacity =
        layer === "near"
          ? 0.45 + Math.random() * 0.35
          : layer === "mid"
          ? 0.3 + Math.random() * 0.3
          : 0.18 + Math.random() * 0.2;

      return {
        id: i,
        left: Math.random() * 100,
        size,
        duration,
        delay: -(Math.random() * 18),
        opacity,
        drift: -28 + Math.random() * 56,
        layer,
      };
    });

    const generatedSparkles: Sparkle[] = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      topOffset: -10 + Math.random() * 22,
      delay: i * 0.14,
      size: 2.5 + Math.random() * 2.5,
    }));

    setFlakes(generatedFlakes);
    setSparkles(generatedSparkles);
  }, []);

  if (flakes.length === 0) return null;

  return (
    <>
      <style>{`
        @keyframes advancedSnowFall {
          0% {
            transform: translate3d(0, -16px, 0) scale(0.95);
          }
          50% {
            transform: translate3d(var(--snow-drift, 18px), 50vh, 0) scale(1.05);
          }
          100% {
            transform: translate3d(calc(var(--snow-drift, 18px) * -0.6), 106vh, 0) scale(0.95);
          }
        }

        .advanced-snow-flake {
          animation-name: advancedSnowFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        /* 15s total loop: ~5.2s smooth flight across screen, ~9.8s pause off-screen */
        @keyframes advancedSantaFlight {
          0% {
            transform: translate3d(-300px, 18px, 0) rotate(-4deg);
            opacity: 0;
          }
          4% {
            opacity: 1;
          }
          12% {
            transform: translate3d(18vw, -8px, 0) rotate(2deg);
          }
          20% {
            transform: translate3d(45vw, 14px, 0) rotate(-3deg);
          }
          28% {
            transform: translate3d(72vw, -10px, 0) rotate(2deg);
          }
          34% {
            opacity: 1;
          }
          36%,
          100% {
            transform: translate3d(calc(100vw + 300px), 6px, 0) rotate(-2deg);
            opacity: 0;
          }
        }

        .advanced-santa-sleigh {
          animation: advancedSantaFlight 15s ease-in-out infinite;
          will-change: transform, opacity;
        }

        @keyframes sparkleTwinkle {
          0%, 100% {
            transform: scale(0.4);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.25);
            opacity: 1;
          }
        }

        .santa-sparkle {
          animation: sparkleTwinkle 0.9s ease-in-out infinite;
        }

        @keyframes reindeerGallop {
          0%, 100% {
            transform: rotate(0deg) translateY(0px);
          }
          50% {
            transform: rotate(-3deg) translateY(-2px);
          }
        }

        .reindeer-anim {
          transform-origin: center;
          animation: reindeerGallop 0.65s ease-in-out infinite;
        }

        @keyframes rudolphPulse {
          0%, 100% {
            filter: drop-shadow(0 0 3px #ef4444);
          }
          50% {
            filter: drop-shadow(0 0 9px #ff4d4d);
          }
        }

        .rudolph-nose {
          animation: rudolphPulse 1.1s ease-in-out infinite;
        }
      `}</style>

      <div
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none overflow-hidden select-none"
      >
        {/* Multi-layer Snowfall */}
        {flakes.map((flake) => (
          <span
            key={flake.id}
            style={
              {
                left: `${flake.left}%`,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
                "--snow-drift": `${flake.drift}px`,
              } as React.CSSProperties
            }
            className={`advanced-snow-flake absolute -top-5 rounded-full bg-white ${
              flake.layer === "near"
                ? "blur-[0.8px] shadow-[0_0_10px_rgba(255,255,255,0.75)]"
                : flake.layer === "mid"
                ? "shadow-[0_0_5px_rgba(255,255,255,0.5)]"
                : "blur-[0.3px]"
            }`}
          />
        ))}

        {/* Santa & Reindeer Sleigh with Sparkle Trail */}
        <div className="advanced-santa-sleigh absolute top-14 md:top-20 left-0 flex items-center">
          {/* Magic Sparkle Trail */}
          <div className="relative mr-1 w-24 md:w-32 h-10 flex items-center">
            <div className="w-full h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-300/35 to-amber-200/80" />
            {sparkles.map((sp, idx) => (
              <span
                key={sp.id}
                style={{
                  left: `${idx * 10}%`,
                  top: `calc(50% + ${sp.topOffset}px)`,
                  width: `${sp.size}px`,
                  height: `${sp.size}px`,
                  animationDelay: `${sp.delay}s`,
                }}
                className="santa-sparkle absolute rounded-full bg-amber-200 shadow-[0_0_6px_#fde68a]"
              />
            ))}
          </div>

          {/* Detailed Sleigh, Santa & Reindeer */}
          <svg
            viewBox="0 0 250 72"
            className="w-44 md:w-56 h-auto drop-shadow-[0_6px_16px_rgba(14,165,233,0.28)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Sleigh Runner (Gold) */}
            <path
              d="M10 58 L84 58 C92 58, 97 52, 97 46"
              stroke="#FBBF24"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path d="M24 51 L24 58 M68 51 L68 58" stroke="#FBBF24" strokeWidth="2.2" />

            {/* Sleigh Body (Crimson + Gold Trim) */}
            <path
              d="M14 48 C26 48, 34 36, 52 36 L82 36 C87 36, 89 41, 84 46 L76 52 L22 52 C16 52, 12 50, 14 48 Z"
              fill="#DC2626"
              stroke="#FCA5A5"
              strokeOpacity="0.4"
              strokeWidth="0.8"
            />
            <path
              d="M28 43 L76 43"
              stroke="#FDE68A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Gift Boxes in Sleigh */}
            <rect x="28" y="25" width="11" height="11" rx="1.5" fill="#16A34A" />
            <path d="M33.5 25 V36 M28 30.5 H39" stroke="#FDE68A" strokeWidth="1.3" />

            <rect x="41" y="27" width="9" height="9" rx="1.5" fill="#0284C7" />
            <path d="M45.5 27 V36 M41 31.5 H50" stroke="#FDE68A" strokeWidth="1.2" />

            {/* Santa Claus */}
            <g>
              {/* Coat */}
              <path d="M55 36 L58 23 H69 L72 36 Z" fill="#EF4444" />
              <path d="M58 29 H69" stroke="#1E293B" strokeWidth="2.2" />
              <rect x="62.2" y="27.5" width="2.6" height="3" rx="0.5" fill="#FBBF24" />
              {/* Head & Beard */}
              <circle cx="64" cy="17" r="4.5" fill="#FDE68A" />
              <path d="M60 18 Q64 25 68.5 18 Q64 21 60 18 Z" fill="#FFFFFF" />
              {/* Santa Hat */}
              <path d="M59 14.5 L69 14.5 L63 6 Z" fill="#DC2626" />
              <rect x="58.5" y="13.5" width="11" height="2.4" rx="1.2" fill="#FFFFFF" />
              <circle cx="62.5" cy="5.5" r="2" fill="#FFFFFF" />
            </g>

            {/* Reins */}
            <path
              d="M71 27 Q122 36 188 27"
              stroke="#FDE68A"
              strokeOpacity="0.7"
              strokeWidth="1.3"
            />

            {/* Reindeer 1 */}
            <g className="reindeer-anim" transform="translate(124, 18)">
              <ellipse cx="15" cy="18" rx="11" ry="5.5" fill="#92400E" />
              <circle cx="25" cy="11" r="4.3" fill="#92400E" />
              <path
                d="M24 7 L21 1 M26 7 L29 1 M22 4 L19 3 M27 4 L30 3"
                stroke="#FDE68A"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M7 23 L3 33 M11 23 L10 33 M19 23 L21 33 M23 23 L28 32"
                stroke="#78350F"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>

            {/* Reindeer 2 (Rudolph) */}
            <g className="reindeer-anim" transform="translate(174, 14)">
              <ellipse cx="15" cy="18" rx="11.5" ry="5.8" fill="#B45309" />
              <circle cx="26" cy="11" r="4.5" fill="#B45309" />
              <path
                d="M25 7 L22 0 M27 7 L31 0 M23 3.5 L20 2.5 M28.5 3.5 L31.5 2.5"
                stroke="#FDE68A"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="30.8" cy="11.5" r="2.2" fill="#EF4444" className="rudolph-nose" />
              <path
                d="M7 23 L2 33 M11 23 L10 33 M19 23 L22 33 M23 23 L29 32"
                stroke="#92400E"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}