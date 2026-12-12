"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Tag, ChevronLeft, ChevronRight } from "lucide-react";

const WHATSAPP_NUMBER = "94751513131";
const AUTO_SLIDE_MS = 4000; // තත්පර 4කට සැරයක් slide වෙනවා

interface PromoSlide {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  photo: string;
  buttonText: string;
  whatsappText: string;
}

// දවසෙන් දවස හෝ event වලට මේ list එකේ (items 6) photo සහ text ලේසියෙන් වෙනස් කරන්න
const PROMO_SLIDES: PromoSlide[] = [
  {
    id: 1,
    badge: "TODAY'S DISCOUNT",
    title: "Custom Speaker Boxes — Special Seasonal Discount",
    subtitle:
      "18mm plywood custom enclosures & event cabinets with special offer pricing. Tap to claim on WhatsApp.",
    photo:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80",
    buttonText: "Claim on WhatsApp",
    whatsappText:
      "Hello K.M SOUNDS, I saw the Custom Speaker Boxes Discount Offer on kmsounds.com. Please share the offer details.",
  },
  {
    id: 2,
    badge: "EVENT DEAL",
    title: "Complete Event Sound Rig Packages — Limited Offer",
    subtitle:
      "Tops, subwoofers & matching racks tailored for live events and DJ setups. Ask for today's package price.",
    photo:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    buttonText: "Get Package Offer",
    whatsappText:
      "Hello K.M SOUNDS, I'm interested in the Event Sound Rig Package offer shown on kmsounds.com.",
  },
  {
    id: 3,
    badge: "PRO AUDIO",
    title: "Power Amplifiers & Signal/Speaker Cables Deal",
    subtitle:
      "Reliable amplification and pro wiring solutions for steady performance. Tap to check current availability.",
    photo:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80",
    buttonText: "Ask on WhatsApp",
    whatsappText:
      "Hello K.M SOUNDS, please share today's offer details for Power Amplifiers & Pro Cables.",
  },
  {
    id: 4,
    badge: "CUSTOM BUILD",
    title: "Made-to-Order Cabinets — Direct Workshop Pricing",
    subtitle:
      "Built to order with clean finish and solid bracing. Send your requirement for a quick quote.",
    photo:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80",
    buttonText: "Request Quote",
    whatsappText:
      "Hello K.M SOUNDS, I want a custom cabinet quote based on the promo banner on kmsounds.com.",
  },
  {
    id: 5,
    badge: "DAILY SPECIAL",
    title: "DJ Booths, Racks & Accessories — Special Promo",
    subtitle:
      "Organize your console, amps, and stage gear cleanly. Tap to claim today's special discount.",
    photo:
      "https://images.unsplash.com/photo-1571266028243-d220c6a23d2d?auto=format&fit=crop&w=1000&q=80",
    buttonText: "Claim Offer",
    whatsappText:
      "Hello K.M SOUNDS, please share details on today's DJ Booths & Racks special offer.",
  },
  {
    id: 6,
    badge: "SEASONAL PICK",
    title: "Holiday & Event Audio Upgrade — Talk to K.M Sounds",
    subtitle:
      "Planning an upcoming event or upgrading your rig? Message us directly on WhatsApp for fast assistance.",
    photo:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1000&q=80",
    buttonText: "Chat on WhatsApp",
    whatsappText:
      "Hello K.M SOUNDS, I saw the Seasonal Audio Upgrade promo on kmsounds.com and would like more details.",
  },
];

// Offer එක ඉවර වුණාම හෝ off කරන්න ඕන වෙලාවට false කරන්න
const IS_PROMO_ENABLED = true;

export default function DiscountPromoBanner() {
  const slides = PROMO_SLIDES.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!IS_PROMO_ENABLED || slides.length <= 1 || isPaused) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(id);
  }, [slides.length, isPaused]);

  if (!IS_PROMO_ENABLED || slides.length === 0) return null;

  const current = slides[activeIndex];

  const openWhatsApp = (text: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full min-w-0 my-6"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => openWhatsApp(current.whatsappText)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openWhatsApp(current.whatsappText);
          }
        }}
        aria-label={current.title}
        className="w-full min-w-0 cursor-pointer group relative overflow-hidden rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-700/60 hover:border-cyan-400/60 shadow-[0_12px_40px_rgba(0,0,0,0.55)] transition-all duration-300"
      >
        {/* Subtle Glassy Top Sheen & Cyan Glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl group-hover:bg-cyan-400/15 transition-colors duration-500" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-w-0">
          {/* Standard Fixed-Size Photo Box: කොච්චර ලොකු Photo එකක් දැම්මත් Card/Grid Size එක වෙනස් නොවේ */}
          <div className="md:col-span-5 w-full min-w-0 h-48 sm:h-52 md:h-56 bg-slate-950/90 relative overflow-hidden shrink-0">
            <img
              src={current.photo}
              alt={current.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950/90 via-slate-950/30 to-transparent" />
          </div>

          {/* Right Discount Content */}
          <div className="md:col-span-7 min-w-0 p-5 sm:p-6 flex flex-col justify-between gap-3.5 relative z-10">
            <div className="space-y-2 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 backdrop-blur-md">
                  <Tag className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">{current.badge}</span>
                </span>

                <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                  {activeIndex + 1} / {slides.length}
                </span>
              </div>

              <h3 className="text-lg sm:text-2xl font-extrabold text-white group-hover:text-cyan-300 transition-colors leading-snug line-clamp-1 sm:line-clamp-2">
                {current.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed line-clamp-2">
                {current.subtitle}
              </p>
            </div>

            {/* Action Button + Slide Controls */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openWhatsApp(current.whatsappText);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-950/60 transition-all group-hover:scale-[1.02]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{current.buttonText}</span>
              </button>

              {/* Prev / Dots / Next */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 bg-slate-950/60 border border-slate-800/80 backdrop-blur-md px-2.5 py-1.5 rounded-full shrink-0"
              >
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous promotion"
                  className="p-1 text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5 px-1">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to promotion ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-5 bg-cyan-400"
                          : "w-2 bg-slate-600 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next promotion"
                  className="p-1 text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}