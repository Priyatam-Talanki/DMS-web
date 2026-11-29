"use client";

import React, { useEffect, useState } from "react";
import { BUSINESS_INFO } from "@/data/business";
import { isWelcomeCompleted, markWelcomeCompleted } from "@/lib/welcomeState";

export default function WelcomeCurtain() {
  const [stage, setStage] = useState<"entering" | "seam" | "parting" | "gone">(() =>
    isWelcomeCompleted() ? "gone" : "entering"
  );
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (isWelcomeCompleted()) {
      setStage("gone");
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      markWelcomeCompleted();
      setStage("gone");
      return;
    }

    // Smooth 0 -> 100 progress over ~1.55s
    const start = performance.now();
    const duration = 1550;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        // Expand laser seam across full width, then split top & bottom vault shutters
        setStage("seam");
      }
    };

    raf = requestAnimationFrame(tick);

    const partTimer = setTimeout(() => {
      setStage("parting");
      // Signal HeroPortraitStage right as shutters part so head-lift begins in full view!
      markWelcomeCompleted();
    }, 1850);

    const cleanupTimer = setTimeout(() => {
      setStage("gone");
    }, 2800);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(partTimer);
      clearTimeout(cleanupTimer);
    };
  }, []);

  if (stage === "gone") return null;

  const isParting = stage === "parting";
  const seamFull = stage === "seam" || stage === "parting";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden select-none"
    >
      {/* ===================================================================
          TOP ARCHITECTURAL VAULT SHUTTER
         =================================================================== */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#05070B] border-b border-white/[0.06] transition-transform duration-[920ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
          isParting ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        {/* Subtle studio radial glow in top shutter */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 50% 100%, rgba(232, 106, 23, 0.16) 0%, transparent 55%)"
          }}
        />

        {/* Top Bar Metadata */}
        <div className="max-w-[1400px] mx-auto px-12 pt-9 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.28em] text-slate-500">
          <span>{BUSINESS_INFO.shortName} · PORTFOLIO</span>
          <span>EST. {BUSINESS_INFO.establishedYear}</span>
        </div>
      </div>

      {/* ===================================================================
          BOTTOM ARCHITECTURAL VAULT SHUTTER
         =================================================================== */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#05070B] border-t border-white/[0.06] transition-transform duration-[920ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform flex flex-col justify-end ${
          isParting ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(30, 64, 122, 0.18) 0%, transparent 55%)"
          }}
        />

        {/* Bottom Counter & Coordinates */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-12 pb-10 flex items-end justify-between">
          <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500 space-y-1">
            <p>AUTHORISED TVS STOCKIST</p>
            <p className="text-slate-400">{BUSINESS_INFO.city}, INDIA</p>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-heading font-extrabold text-5xl xl:text-6xl leading-none tracking-tighter text-white tabular-nums">
              {String(pct).padStart(3, "0")}
            </span>
            <span className="font-mono text-sm font-bold text-accent-500">%</span>
          </div>
        </div>
      </div>

      {/* ===================================================================
          CENTER HORIZONTAL LASER SEAM & KINETIC WELCOME EMBLEM
         =================================================================== */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${
          isParting ? "opacity-0 scale-105" : "opacity-100 scale-100"
        }`}
      >
        {/* Expanding Horizontal Molten-Copper Laser Seam at 50vh */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
          <div
            style={{ width: seamFull ? "100%" : `${Math.max(12, pct * 0.65)}%` }}
            className="h-[1px] bg-gradient-to-r from-transparent via-accent-500 to-transparent shadow-[0_0_20px_rgba(232,106,23,0.9)] transition-all duration-300 ease-out"
          />
        </div>

        {/* Center Badge & Staggered Kinetic Welcome Title */}
        <div className="relative z-10 px-10 py-8 rounded-3xl bg-[#05070B]/90 backdrop-blur-md flex flex-col items-center text-center gap-4">
          {/* Animated SVG Precision Hex-Thread Emblem */}
          <svg
            width="54"
            height="54"
            viewBox="0 0 54 54"
            fill="none"
            className="mb-1"
          >
            <path
              d="M27 3L47.7846 15V39L27 51L6.21539 39V15L27 3Z"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />
            <path
              d="M27 3L47.7846 15V39L27 51L6.21539 39V15L27 3Z"
              stroke="#E86A17"
              strokeWidth="2"
              strokeDasharray="150"
              strokeDashoffset={150 - (150 * pct) / 100}
              className="transition-all duration-100"
            />
            <circle
              cx="27"
              cy="27"
              r="11"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeDasharray="70"
              strokeDashoffset={70 - (70 * pct) / 100}
            />
            <circle cx="27" cy="27" r="3" fill="#E86A17" />
          </svg>

          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.38em] text-accent-400">
            WELCOME TO
          </span>

          <div className="space-y-1">
            <p className="font-heading font-extrabold uppercase tracking-[-0.03em] text-3xl xl:text-5xl bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              {BUSINESS_INFO.name}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-400 pt-1">
              {BUSINESS_INFO.tagline}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
