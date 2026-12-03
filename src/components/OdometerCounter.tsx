"use client";

import React, { useEffect, useRef, useState } from "react";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * ANIMATION #6 — Mechanical Odometer Digit Roll:
 * Physical vertical digit-wheel columns (0..9) that roll smoothly into place
 * with staggered column inertia once scrolled into view.
 */
export default function OdometerCounter({
  value,
  prefix = "",
  suffix = "",
  className = ""
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    io.observe(node);
    return () => io.disconnect();
  }, []);

  const chars = String(value).split("");

  return (
    <span
      ref={rootRef}
      aria-label={`${prefix}${value}${suffix}`}
      className={`inline-flex items-baseline tabular-nums select-none ${className}`}
    >
      {prefix && <span>{prefix}</span>}

      <span aria-hidden="true" className="inline-flex items-center">
        {chars.map((ch, idx) => {
          const digit = Number(ch);
          if (Number.isNaN(digit)) {
            return <span key={idx}>{ch}</span>;
          }

          return (
            <span
              key={idx}
              className="relative inline-block h-[1.12em] overflow-hidden leading-[1.12em]"
            >
              <span
                style={{
                  transform: active ? `translate3d(0, -${digit * 10}%, 0)` : "translate3d(0, 0%, 0)",
                  transition: `transform ${780 + idx * 130}ms cubic-bezier(0.16, 1, 0.3, 1)`
                }}
                className="flex flex-col will-change-transform"
              >
                {DIGITS.map((d) => (
                  <span key={d} className="h-[1.12em] leading-[1.12em] block text-center">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>

      {suffix && <span>{suffix}</span>}
    </span>
  );
}
