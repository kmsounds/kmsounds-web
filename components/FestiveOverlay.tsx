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
}

export default function FestiveOverlay() {
  const [flakes, setFlakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    const generated: Snowflake[] = Array.from({ length: 32 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 3 + Math.random() * 5,
      duration: 10 + Math.random() * 10,
      delay: -(Math.random() * 18),
      opacity: 0.28 + Math.random() * 0.45,
      drift: -20 + Math.random() * 40,
    }));

    setFlakes(generated);
  }, []);

  if (flakes.length === 0) return null;

  return (
    <>
      <style jsx global>{`
        @keyframes festiveSnowFall {
          0% {
            transform: translate3d(0, -12px, 0);
          }
          50% {
            transform: translate3d(var(--snow-drift, 15px), 50vh, 0);
          }
          100% {
            transform: translate3d(calc(var(--snow-drift, 15px) * -0.5), 105vh, 0);
          }
        }

        .festive-snow-flake {
          animation-name: festiveSnowFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        @keyframes santaFlyAcross {
          0% {
            transform: translate3d(-260px, 12px, 0) rotate(-3deg);
            opacity: 0;
          }
          5% {
            opacity: 0.9;
          }
          18% {
            transform: translate3d(45vw, -10px, 0) rotate(1deg);
          }
          32% {
            opacity: 0.9;
          }
          36%,
          100% {
            transform: translate3d(calc(100vw + 260px), 8px, 0) rotate(-2deg);
            opacity: 0;
          }
        }

        .santa-sleigh-runner {
          animation: santaFlyAcross 15s ease-in-out infinite;
          will-change: transform, opacity;
        }
      `}</style>

      <div
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none overflow-hidden select-none"
      >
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
            className="festive-snow-flake absolute -top-4 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.6)]"
          />
        ))}

        <div className="santa-sleigh-runner absolute top-14 md:top-20 left-0 flex items-center gap-1.5 opacity-85 drop-shadow-[0_4px_12px_rgba(34,211,238,0.25)]">
          <div className="h-[2px] w-14 md:w-20 rounded-full bg-gradient-to-r from-transparent via-amber-200/50 to-white/80" />

          <svg
            viewBox="0 0 220 60"
            className="w-36 md:w-44 h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 42 C24 42, 32 32, 48 32 L72 32 C76 32, 78 36, 74 40 L68 46 L20 46 C14 46, 10 44, 12 42 Z"
              fill="#DC2626"
            />
            <path
              d="M8 49 L76 49 C82 49, 86 45, 86 41"
              stroke="#FBBF24"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="32" cy="27" r="7" fill="#16A34A" />
            <circle cx="39" cy="28" r="5.5" fill="#F59E0B" />
            <circle cx="54" cy="23" r="6.5" fill="#DC2626" />
            <circle cx="55" cy="15" r="4" fill="#FDE68A" />
            <path d="M51 13 L59 13 L54 7 Z" fill="#DC2626" />
            <circle cx="53.5" cy="7" r="1.5" fill="#FFFFFF" />
            <path d="M52 17 Q55 21 59 17" fill="#FFFFFF" />

            <path
              d="M62 24 Q105 32 168 25"
              stroke="#FDE68A"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />

            <g transform="translate(112, 16)">
              <ellipse cx="14" cy="16" rx="10" ry="5" fill="#B45309" />
              <circle cx="23" cy="10" r="4" fill="#B45309" />
              <path
                d="M22 6 L20 1 M24 6 L27 1"
                stroke="#FDE68A"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M7 20 L4 29 M11 20 L10 29 M18 20 L19 29 M21 20 L25 28"
                stroke="#92400E"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>

            <g transform="translate(154, 13)">
              <ellipse cx="14" cy="16" rx="10.5" ry="5.2" fill="#D97706" />
              <circle cx="24" cy="10" r="4.2" fill="#D97706" />
              <path
                d="M23 6 L21 0 M25 6 L28 0"
                stroke="#FDE68A"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="28.5" cy="10.5" r="2" fill="#EF4444" />
              <path
                d="M7 20 L3 29 M11 20 L10 29 M18 20 L20 29 M21 20 L26 28"
                stroke="#B45309"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}