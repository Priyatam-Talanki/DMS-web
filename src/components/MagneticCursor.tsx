"use client";

import React, { useEffect, useRef } from "react";

export default function MagneticCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let hoveringInteractive = false;
    let visible = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        target?.closest("a, button, input, textarea, [data-cursor-hover]")
      );
    };

    const onLeave = () => {
      visible = false;
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      }
      if (ringRef.current) {
        const scale = hoveringInteractive ? 1.65 : 1;
        ringRef.current.style.opacity = visible ? "1" : "0";
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${scale})`;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block w-9 h-9 rounded-full border border-white/40 mix-blend-difference opacity-0 transition-[opacity] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block w-1.5 h-1.5 rounded-full bg-accent-500 opacity-0 will-change-transform"
      />
    </>
  );
}
