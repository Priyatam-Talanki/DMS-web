import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Clock,
  Factory,
  HardHat,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store
} from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import FastenerSpecGauge from "@/components/FastenerSpecGauge";
import FastenerStudio3D from "@/components/FastenerStudio3D";
import OdometerCounter from "@/components/OdometerCounter";
import ScrollReveal from "@/components/ScrollReveal";
import SplitLineReveal from "@/components/SplitLineReveal";
import StickyStackDeck from "@/components/StickyStackDeck";
import TvsCertificateSection from "@/components/TvsCertificateSection";
import { BUSINESS_INFO, isValidLocale, type Locale } from "@/data/business";
import { getLocalizedText, PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { TRANSLATIONS } from "@/data/translations";

function splitTaglineIntoLines(tagline: string): [string, string] {
  // Splits "Strong Fasteners. Trusted Since 1970." (or localized equivalents) cleanly into 2 lines
  const dotIdx = tagline.indexOf(". ");
  if (dotIdx !== -1) {
    return [tagline.slice(0, dotIdx + 1), tagline.slice(dotIdx + 2)];
  }
  const dandaIdx = tagline.indexOf("। ");
  if (dandaIdx !== -1) {
    return [tagline.slice(0, dandaIdx + 1), tagline.slice(dandaIdx + 2)];
  }
  return [tagline, ""];
}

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
  const [tagLine1, tagLine2] = splitTaglineIntoLines(t.tagline);
  const heroLines = tagLine2 ? [tagLine1, tagLine2] : [tagLine1];

  const yearsActive = new Date().getFullYear() - BUSINESS_INFO.establishedYear;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* =====================================================================
          1. INSTANT HERO: ANIMATION #3 (SPLIT-LINE TEXT RISE) + 3D STEEL BOLT
         ===================================================================== */}
      <section className="forge-stage-bg text-white relative overflow-hidden border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-center">
            {/* Left Editorial Headline + Tactile Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-500/15 border border-accent-500/40 text-amber-300 text-xs sm:text-sm font-extrabold">
                <ShieldCheck className="w-4 h-4 text-accent-400 shrink-0" />
                <span>{t.tvsBadge}</span>
              </div>

              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-slate-400">
                  {t.brandName} · Est. {BUSINESS_INFO.establishedYear}
                </p>

                {/* ANIMATION #3 — Zero preloader, crisp split-line baseline rise */}
                <SplitLineReveal
                  immediate
                  as="h1"
                  staggerMs={110}
                  baseDelayMs={60}
                  lines={heroLines}
                  className="font-heading font-extrabold text-3xl/[1.34] sm:text-4xl/[1.3] xl:text-[46px]/[1.26] tracking-tight text-white"
                />

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                  {t.heroLead}
                </p>
              </div>

              {/* ANIMATION #7 — Tactile Spring-Press Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 max-w-xl">
                <Link
                  href={`/${locale}/products/`}
                  className="tactile-btn tactile-btn-lift min-h-[54px] px-6 py-3.5 rounded-2xl bg-accent-500 hover:bg-accent-600 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-accent-500/20"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </Link>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn tactile-btn-lift min-h-[54px] px-6 py-3.5 rounded-2xl bg-whatsapp-600 hover:bg-whatsapp-700 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>{t.heroWhatsappBtn}</span>
                </a>
              </div>

              {/* Clean Direct Phone Strip */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1 text-sm">
                <a
                  href={`tel:+91${BUSINESS_INFO.phones.primary}`}
                  className="tactile-btn min-h-[44px] px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-bold inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-accent-400 shrink-0" />
                  <span>{BUSINESS_INFO.phones.primary}</span>
                </a>
                <a
                  href={`tel:+91${BUSINESS_INFO.phones.secondary}`}
                  className="tactile-btn min-h-[44px] px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-bold inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-accent-400 shrink-0" />
                  <span>{BUSINESS_INFO.phones.secondary}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 px-2">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{BUSINESS_INFO.workingHours}</span>
                </span>
              </div>
            </div>

            {/* Right Photorealistic GGX PBR 3D Steel Fastener */}
            <div className="lg:col-span-6">
              <FastenerStudio3D />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. ANIMATION #6 — MECHANICAL ODOMETER CREDENTIALS BAR
         ===================================================================== */}
      <section className="bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            <div className="p-4 sm:p-5 rounded-2xl bg-steel-50 border border-steel-200/80">
              <OdometerCounter
                value={BUSINESS_INFO.establishedYear}
                className="font-heading font-extrabold text-3xl sm:text-4xl text-navy-950"
              />
              <p className="text-xs sm:text-sm font-bold text-steel-600 mt-1">{t.trustSince}</p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-steel-50 border border-steel-200/80">
              <OdometerCounter
                value={yearsActive}
                suffix="+"
                className="font-heading font-extrabold text-3xl sm:text-4xl text-accent-600"
              />
              <p className="text-xs sm:text-sm font-bold text-steel-600 mt-1">
                Years of Hardware Trust
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-steel-50 border border-steel-200/80">
              <OdometerCounter
                value={7}
                className="font-heading font-extrabold text-3xl sm:text-4xl text-navy-950"
              />
              <p className="text-xs sm:text-sm font-bold text-steel-600 mt-1">
                Core Fastener Divisions
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-steel-50 border border-steel-200/80">
              <OdometerCounter
                value={24}
                prefix="M6–M"
                className="font-heading font-extrabold text-3xl sm:text-4xl text-navy-950"
              />
              <p className="text-xs sm:text-sm font-bold text-steel-600 mt-1">{t.trustTvs}</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CLEAN, UNCROWDED FASTENER PORTFOLIO GRID (#3 + #7)
         ===================================================================== */}
      <section className="py-16 sm:py-22 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600">
                7 FASTENER DIVISIONS
              </span>
              <SplitLineReveal
                as="h2"
                lines={[t.categoriesTitle]}
                className="font-heading font-extrabold text-2xl/[1.32] sm:text-4xl/[1.26] text-navy-950"
              />
              <p className="text-steel-600 text-base sm:text-lg max-w-2xl">
                {t.categoriesSubtitle}
              </p>
            </div>

            <Link
              href={`/${locale}/products/`}
              className="tactile-btn tactile-btn-lift min-h-[48px] px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>{t.viewAllProducts}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const catName = getLocalizedText(cat.name, locale);
              const catDesc = getLocalizedText(cat.description, locale);
              const count = PRODUCTS.filter((p) => p.category === cat.slug).length;

              return (
                <ScrollReveal
                  key={cat.slug}
                  delayMs={idx * 45}
                  className={idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
                >
                  <Link
                    href={`/${locale}/products/?category=${cat.slug}`}
                    className="tactile-btn pc-card-hover block h-full rounded-3xl bg-white border border-steel-200 hover:border-navy-700 shadow-plate overflow-hidden group"
                  >
                    <div
                      className={`relative w-full bg-steel-100 overflow-hidden border-b border-steel-200 ${
                        idx === 0 ? "aspect-[16/9] sm:aspect-[21/9]" : "aspect-[16/10]"
                      }`}
                    >
                      <Image
                        src={cat.image}
                        alt={catName}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy-950/85 text-white text-xs font-extrabold">
                        {count} {t.categoryItemsCount}
                      </span>
                    </div>

                    <div className="p-6 flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <h3 className="font-heading font-extrabold text-xl/[1.3] text-navy-950 group-hover:text-accent-600 transition-colors">
                          {catName}
                        </h3>
                        <p className="text-sm text-steel-600 leading-relaxed">{catDesc}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-steel-400 group-hover:text-accent-600 shrink-0 mt-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. INTERACTIVE SPANNER & GRADE SPEC GAUGE (TACTILE CHIPS #7)
         ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-y border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <FastenerSpecGauge lang={locale} />
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================================
          5. ANIMATION #2 — STICKY STACKING CARDS (WHY DME & 1970 LEGACY)
         ===================================================================== */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Pinned Intro */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600">
                EST. {BUSINESS_INFO.establishedYear} · {BUSINESS_INFO.city}
              </span>
              <SplitLineReveal
                as="h2"
                lines={[t.whyTitle]}
                className="font-heading font-extrabold text-2xl/[1.32] sm:text-4xl/[1.26] text-navy-950"
              />
              <p className="text-steel-600 text-base sm:text-lg leading-relaxed">
                {t.whySubtitle}
              </p>

              <div className="pt-2">
                <Link
                  href={`/${locale}/about/`}
                  className="tactile-btn tactile-btn-lift min-h-[48px] px-6 py-3 rounded-xl border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white font-extrabold text-sm inline-flex items-center gap-2"
                >
                  <span>{t.readOurStory}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Sticky Stacking Card Deck (#2) */}
            <div className="lg:col-span-7">
              <StickyStackDeck
                items={[
                  {
                    badge: "SINCE 1970",
                    subtitle: BUSINESS_INFO.formerName,
                    title: t.why1Title,
                    description: t.why1Desc
                  },
                  {
                    badge: "TVS AUTHORISED",
                    subtitle: `${BUSINESS_INFO.city}, AP`,
                    title: t.why2Title,
                    description: t.why2Desc,
                    dark: true
                  },
                  {
                    badge: "M6 – M24 & INCH",
                    subtitle: "MS & ZINC-PLATED",
                    title: t.why3Title,
                    description: t.why3Desc
                  },
                  {
                    badge: "DIRECT OFFICE",
                    subtitle: BUSINESS_INFO.workingHours,
                    title: t.why4Title,
                    description: t.why4Desc,
                    dark: true
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. SECTORS WE PARTNER WITH (UNCROWDED 3-PILLAR ROW)
         ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-t border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <SplitLineReveal
              as="h2"
              lines={[t.serveTitle]}
              className="font-heading font-extrabold text-2xl/[1.32] sm:text-3xl/[1.28] text-navy-950"
            />
            <p className="text-steel-600 text-base sm:text-lg">{t.serveSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Store, title: t.serveShopsTitle, desc: t.serveShopsDesc },
              { icon: Building2, title: t.serveWholesalersTitle, desc: t.serveWholesalersDesc },
              { icon: HardHat, title: t.serveContractorsTitle, desc: t.serveContractorsDesc }
            ].map((item, i) => (
              <ScrollReveal key={i} delayMs={i * 60}>
                <div className="pc-card-hover h-full p-7 rounded-3xl bg-surface border border-steel-200 transition-all">
                  <span className="w-12 h-12 rounded-2xl bg-navy-950 text-accent-400 inline-flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6" />
                  </span>
                  <h3 className="font-heading font-extrabold text-xl/[1.3] text-navy-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-steel-600 text-sm sm:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <TvsCertificateSection lang={locale} />

      {/* =====================================================================
          7. FREQUENTLY ASKED QUESTIONS
         ===================================================================== */}
      <section className="py-16 sm:py-20 bg-surface border-t border-steel-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <SplitLineReveal
              as="h2"
              lines={[t.faqTitle]}
              className="font-heading font-extrabold text-2xl/[1.32] sm:text-4xl/[1.26] text-navy-950"
            />
            <p className="text-steel-600 text-base sm:text-lg">{t.faqSubtitle}</p>
          </div>

          <ScrollReveal>
            <FaqAccordion faqs={t.faqs} />
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================================
          8. DIRECT CONTACT CTA BAND
         ===================================================================== */}
      <section className="forge-stage-bg text-white py-16 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Factory className="w-10 h-10 text-accent-400 mx-auto" />
          <SplitLineReveal
            as="h2"
            lines={[t.ctaBandTitle]}
            className="font-heading font-extrabold text-2xl/[1.32] sm:text-4xl/[1.26] text-white"
          />
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            {t.ctaBandSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={`/${locale}/enquiry/`}
              className="tactile-btn tactile-btn-lift min-h-[52px] px-7 py-3 rounded-2xl bg-accent-500 hover:bg-accent-600 text-white font-extrabold text-base inline-flex items-center gap-2 shadow-lg"
            >
              <span>{t.navEnquiry}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href={`tel:+91${BUSINESS_INFO.phones.primary}`}
              className="tactile-btn tactile-btn-lift min-h-[52px] px-6 py-3 rounded-2xl bg-white text-navy-950 font-extrabold text-base inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-accent-600" />
              <span>{t.heroCallPrimary}</span>
            </a>

            <a
              href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn tactile-btn-lift min-h-[52px] px-6 py-3 rounded-2xl bg-whatsapp-600 hover:bg-whatsapp-700 text-white font-extrabold text-base inline-flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t.navWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
