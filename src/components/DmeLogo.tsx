import React from "react";
import Image from "next/image";
import { BUSINESS_INFO } from "@/data/business";

export default function DmeLogo({
  light = false,
  compact = false,
  brandText
}: {
  light?: boolean;
  compact?: boolean;
  brandText?: string;
}) {
  if (BUSINESS_INFO.logoUrl) {
    return (
      <Image
        src={BUSINESS_INFO.logoUrl}
        alt={BUSINESS_INFO.name}
        width={compact ? 116 : 164}
        height={42}
        className="h-10 w-auto object-contain"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-3 select-none group">
      {/* Precision Hex-Thread Monogram Emblem */}
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:rotate-[30deg]"
      >
        <path
          d="M21 2.5L37.0215 11.75V30.25L21 39.5L4.97853 30.25V11.75L21 2.5Z"
          fill={light ? "#143159" : "#0B1F3A"}
          stroke={light ? "#E86A17" : "#0B1F3A"}
          strokeWidth="2"
        />
        <path
          d="M21 6.5L33.5574 13.75V28.25L21 35.5L8.44263 28.25V13.75L21 6.5Z"
          stroke={light ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.18)"}
          strokeWidth="1.2"
        />
        <circle cx="21" cy="21" r="9.5" stroke="#E86A17" strokeWidth="2.6" />
        <path
          d="M15.2 21C15.2 17.7967 17.7967 15.2 21 15.2C24.2033 15.2 26.8 17.7967 26.8 21"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="21" cy="21" r="3.2" fill="#FFFFFF" />
      </svg>

      <span className="flex flex-col leading-tight">
        <span
          className={`font-heading font-extrabold tracking-tight ${
            compact ? "text-base" : "text-base sm:text-lg"
          } ${light ? "text-white" : "text-navy-900"}`}
        >
          {compact ? BUSINESS_INFO.shortName : brandText || BUSINESS_INFO.name}
        </span>
        {!compact && (
          <span
            className={`text-[11px] font-bold tracking-wider uppercase ${
              light ? "text-steel-300" : "text-steel-600"
            }`}
          >
            {BUSINESS_INFO.city} · Est. {BUSINESS_INFO.establishedYear}
          </span>
        )}
      </span>
    </span>
  );
}
