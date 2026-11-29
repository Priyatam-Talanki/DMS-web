import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroPortraitStage from "@/components/HeroPortraitStage";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollSculpture3D from "@/components/ScrollSculpture3D";
import Tilt3DCard from "@/components/Tilt3DCard";
import { BUSINESS_INFO, isValidLocale, type Locale } from "@/data/business";
import { getLocalizedText, PRODUCT_CATEGORIES } from "@/data/products";
import { TRANSLATIONS } from "@/data/translations";

export default async function HomePage({
  params
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const locale: Locale = lang;
  const t = TRANSLATIONS[locale];

  return (
    <>
      {/* =====================================================================
          CHAPTER 01 — NEURAL-CUTOUT PORTRAIT REVEAL + RISING BEHIND-HEAD NAME
         ===================================================================== */}
      <HeroPortraitStage />

      {/* =====================================================================
          CHAPTER 02 — INTERACTIVE 3D WEBGL SCULPTURE STAGE
         ===================================================================== */}
      <ScrollSculpture3D />

      {/* =====================================================================
          CHAPTER 03 — DARK TITANIUM 3D LEVITATING PRODUCT GALLERY
         ===================================================================== */}
      <section className="py-32 bg-[#0A0E17] text-white border-t border-white/[0.06]">
        <div className="max-w-[1380px] mx-auto px-10 space-y-16">
          <ScrollReveal className="flex items-end justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-extrabold uppercase tracking-[0.26em] text-accent-400 block">
                CURATED PORTFOLIO
              </span>
              <h2 className="font-heading font-extrabold text-4xl/[1.2] xl:text-5xl/[1.18] tracking-tight text-white">
                {t.categoriesTitle}
              </h2>
            </div>

            <Link
              href={`/${locale}/products/`}
              className="h-12 px-6 rounded-full border border-white/15 hover:bg-white hover:text-neutral-950 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <span>{t.viewAllProducts}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-3 gap-9">
            {PRODUCT_CATEGORIES.slice(0, 6).map((cat, idx) => {
              const catName = getLocalizedText(cat.name, locale);
              const catDesc = getLocalizedText(cat.description, locale);

              return (
                <ScrollReveal key={cat.slug} delayMs={idx * 60}>
                  <Link
                    href={`/${locale}/products/?category=${cat.slug}`}
                    className="block group"
                  >
                    <Tilt3DCard
                      maxTilt={7}
                      className="rounded-[28px] bg-[#111726] border border-white/[0.08] hover:border-accent-500/45 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] transition-all overflow-hidden"
                    >
                      <div className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden">
                        <Image
                          src={cat.image}
                          alt={catName}
                          fill
                          sizes="33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>

                      <div className="p-7 flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <h3 className="font-heading font-extrabold text-xl/[1.28] text-white group-hover:text-accent-400 transition-colors">
                            {catName}
                          </h3>
                          <p className="text-sm text-slate-400 line-clamp-2">{catDesc}</p>
                        </div>

                        <span className="w-10 h-10 rounded-full bg-white/[0.07] group-hover:bg-accent-500 text-white inline-flex items-center justify-center shrink-0 transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Tilt3DCard>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 04 — MINIMALIST ARCHITECTURAL STATEMENT
         ===================================================================== */}
      <section className="py-32 bg-[#07090E] text-white border-t border-white/[0.06]">
        <div className="max-w-[1160px] mx-auto px-10 text-center space-y-9">
          <ScrollReveal className="space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-slate-400 block">
              {BUSINESS_INFO.formerName} · EST. {BUSINESS_INFO.establishedYear}
            </span>
            <h2 className="font-heading font-extrabold text-5xl/[1.18] xl:text-6xl/[1.14] tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
              Five Decades of Industrial Precision in {BUSINESS_INFO.city}.
            </h2>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="flex items-center justify-center gap-4 pt-2">
            <Link
              href={`/${locale}/about/`}
              className="h-13 px-8 py-3.5 rounded-full bg-accent-500 hover:bg-accent-400 text-white text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-2 transition-colors shadow-lg shadow-accent-500/20"
            >
              <span>{t.readOurStory}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href={`/${locale}/enquiry/`}
              className="h-13 px-8 py-3.5 rounded-full border border-white/20 hover:bg-white hover:text-neutral-950 text-white text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
            >
              <span>{t.navEnquiry}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
