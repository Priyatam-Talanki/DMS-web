"use client";

import React, { useEffect, useRef } from "react";

export interface StackCardItem {
  badge: string;
  title: string;
  subtitle?: string;
  description: string;
  dark?: boolean;
}

/**
 * ANIMATION #2 — Sticky Stacking Cards (Apple / Stripe Card-Deck Scroll):
 * As the user scrolls down on Mobile or PC, each card glides up and stacks
 * cleanly over the previous card while underlying cards scale down subtly (0.95).
 */
export default function StickyStackDeck({
  items,
  topOffsetPx = 92
}: {
  items: StackCardItem[];
  topOffsetPx?: number;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;

    const updateScales = () => {
      const cards = cardRefs.current;
      for (let i = 0; i < cards.length - 1; i++) {
        const current = cards[i];
        const next = cards[i + 1];
        if (!current || !next) continue;

        const nextRect = next.getBoundingClientRect();
        const stickY = topOffsetPx + i * 18;
        const dist = nextRect.top - stickY;
        // When next card approaches from 340px below down to stickY + 18px, smoothly scale down current card
        const overlapProgress = Math.max(0, Math.min(1, 1 - (dist - 18) / 320));
        const scale = 1 - overlapProgress * 0.045;
        const brightness = 1 - overlapProgress * 0.08;

        current.style.transform = `scale(${scale.toFixed(3)})`;
        current.style.filter = `brightness(${brightness.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateScales);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScales();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length, topOffsetPx]);

  return (
    <div ref={wrapperRef} className="space-y-5 sm:space-y-6">
      {items.map((item, idx) => {
        const stickyTop = topOffsetPx + idx * 18;
        const isDark = item.dark;

        return (
          <div
            key={idx}
            style={{ top: `${stickyTop}px`, zIndex: 10 + idx }}
            className="sticky"
          >
            <div
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`origin-top rounded-3xl p-6 sm:p-9 border transition-[box-shadow] will-change-transform ${
                isDark
                  ? "bg-navy-950 text-white border-slate-800 shadow-[0_-8px_32px_rgba(5,14,29,0.28)]"
                  : "bg-white text-navy-950 border-steel-200 shadow-[0_-6px_28px_rgba(11,31,58,0.08)]"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2.5 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full font-mono text-xs font-extrabold tracking-wider ${
                        isDark
                          ? "bg-accent-500 text-white"
                          : "bg-navy-950 text-accent-400"
                      }`}
                    >
                      {item.badge}
                    </span>
                    {item.subtitle && (
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isDark ? "text-slate-400" : "text-steel-500"
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-heading font-extrabold text-xl/[1.3] sm:text-2xl/[1.28] ${
                      isDark ? "text-white" : "text-navy-950"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isDark ? "text-slate-300" : "text-steel-600"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`hidden sm:inline-flex font-heading font-extrabold text-4xl select-none ${
                    isDark ? "text-white/10" : "text-navy-950/[0.07]"
                  }`}
                >
                  0{idx + 1}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
