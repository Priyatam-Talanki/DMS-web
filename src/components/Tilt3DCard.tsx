"use client";

import React, { useRef, useState } from "react";

/**
 * Tactile 3D Perspective Plate Card:
 * - On PC pointers: subtle damped 3D tilt (max ±4.5 deg) + metallic cursor sheen.
 * - On Mobile / Touch: zero hover stickiness, clean instant tactile response.
 */
export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 4.5
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glare, setGlare] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);

    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    setStyle({
      transform: `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, -3px, 0)`,
      transition: "transform 90ms ease-out"
    });
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setStyle({
      transform: "perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)",
      transition: "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)"
    });
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={style}
      className={`tilt-plate relative overflow-hidden ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        style={{
          opacity: glare.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.22), transparent 65%)`
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
    </div>
  );
}
