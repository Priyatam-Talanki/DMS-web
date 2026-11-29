"use client";

import React, { useEffect, useRef } from "react";
import FastenerStudio3D from "@/components/FastenerStudio3D";
import { BUSINESS_INFO } from "@/data/business";

/**
 * Ultra-clean PC Scroll-Reactive 3D Engineering Sculpture Section
 */
export default function ScrollSculpture3D() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current || !cardRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewH = window.innerHeight || 1;
      const progress = Math.max(-1, Math.min(1, (viewH * 0.5 - (rect.top + rect.height * 0.5)) / viewH));
      const rotX = progress * 5.5;
      const translateY = progress * -18;
      cardRef.current.style.transform = `perspective(1400px) rotateX(${rotX.toFixed(
        2
      )}deg) translate3d(0, ${translateY.toFixed(1)}px, 0)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="sculpture-stage"
      ref={sectionRef}
      className="py-28 xl:py-36 bg-[#070B12] text-white relative overflow-hidden"
    >
      {/* Minimal ambient studio radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_50%,rgba(232,106,23,0.13),transparent_52%)]"
      />

      <div className="max-w-[1380px] mx-auto px-10 grid grid-cols-12 gap-14 items-center relative z-10">
        {/* Left Plain Editorial Copy + 3 Architectural Pillars */}
        <div className="col-span-5 space-y-10">
          <div className="space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-accent-400 block">
              INTERACTIVE 3D CAD SCULPTURE
            </span>
            <h2 className="font-heading font-extrabold text-4xl/[1.22] xl:text-5xl/[1.18] tracking-tight text-white">
              Engineered to Hold Everything Together.
            </h2>
            <p className="text-slate-400 text-base xl:text-lg leading-relaxed">
              Inspect our helical thread geometry in 360°. Toggle between exploded assembly and
              torqued clamping across Zinc-Plated and Mild Steel finishes.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
            <div>
              <p className="font-heading font-extrabold text-3xl text-white">
                {BUSINESS_INFO.establishedYear}
              </p>
              <p className="text-xs uppercase tracking-wider text-slate-400 mt-1">Foundation</p>
            </div>
            <div>
              <p className="font-heading font-extrabold text-3xl text-accent-400">TVS</p>
              <p className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                Authorised Stock
              </p>
            </div>
            <div>
              <p className="font-heading font-extrabold text-3xl text-white">10.9</p>
              <p className="text-xs uppercase tracking-wider text-slate-400 mt-1">High Tensile</p>
            </div>
          </div>
        </div>

        {/* Right Scroll-Tilted Interactive WebGL 3D Fastener Stage */}
        <div className="col-span-7">
          <div ref={cardRef} className="will-change-transform transition-transform duration-150 ease-out">
            <FastenerStudio3D />
          </div>
        </div>
      </div>
    </section>
  );
}
