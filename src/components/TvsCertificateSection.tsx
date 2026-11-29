"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShieldCheck, X, ZoomIn } from "lucide-react";
import { BUSINESS_INFO, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

export default function TvsCertificateSection({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!BUSINESS_INFO.tvsCertificateImage) {
    return null;
  }

  return (
    <section className="py-16 bg-white border-y border-steel-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-surface p-6 sm:p-10 border border-steel-200 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 text-accent-600 text-xs font-extrabold">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.tvsBadge}</span>
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-navy-950">
              {t.tvsTitle}
            </h2>
            <p className="text-steel-600 text-base">{t.tvsSubtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="group relative rounded-2xl overflow-hidden border-2 border-steel-200 hover:border-accent-500 bg-white shadow-plate aspect-[4/3]"
          >
            <Image
              src={BUSINESS_INFO.tvsCertificateImage}
              alt={t.tvsTitle}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-contain p-3"
            />
            <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-navy-950/85 text-white text-xs font-bold inline-flex items-center gap-1.5">
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Zoom</span>
            </span>
          </button>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/85 p-4 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-3xl w-full bg-white rounded-2xl p-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={t.tvsCloseLightbox}
                className="min-h-[44px] px-3 rounded-xl bg-steel-100 text-navy-900 font-bold text-sm inline-flex items-center gap-1.5"
              >
                <X className="w-4 h-4" />
                <span>{t.tvsCloseLightbox}</span>
              </button>
            </div>
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={BUSINESS_INFO.tvsCertificateImage}
                alt={t.tvsTitle}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
