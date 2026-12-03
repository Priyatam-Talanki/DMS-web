"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * ANIMATION #3 — Split-Line Clip-Path Text Rise:
 * Zero loading curtain. Lines glide cleanly upward out of invisible baseline masks
 * immediately on mount (`immediate`) or the instant they enter the viewport.
 */
export default function SplitLineReveal({
  lines,
  as: Tag = "div",
  className = "",
  lineClassName = "",
  staggerMs = 95,
  baseDelayMs = 0,
  immediate = false
}: {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  lineClassName?: string;
  staggerMs?: number;
  baseDelayMs?: number;
  immediate?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [risen, setRisen] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setRisen(true));
      return () => cancelAnimationFrame(id);
    }

    const node = containerRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRisen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    io.observe(node);
    return () => io.disconnect();
  }, [immediate]);

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className={`split-line-mask ${lineClassName}`}>
            <span
              style={{ transitionDelay: `${baseDelayMs + idx * staggerMs}ms` }}
              className={`split-line-inner ${risen ? "is-risen" : ""}`}
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
