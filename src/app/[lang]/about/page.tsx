import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, History, Phone } from "lucide-react";
import OdometerCounter from "@/components/OdometerCounter";
import SplitLineReveal from "@/components/SplitLineReveal";
import StickyStackDeck from "@/components/StickyStackDeck";
import TvsCertificateSection from "@/components/TvsCertificateSection";
import { BUSINESS_INFO, isValidLocale, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

export async function generateMetadata({
  params
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "en";
  const t = TRANSLATIONS[locale];

  return {
    title: t.aboutTitle,
    description: t.aboutSubtitle,
    alternates: {
      canonical: `/${locale}/about/`,
      languages: {
        en: "/en/about/",
        te: "/te/about/",
        hi: "/hi/about/",
        "x-default": "/en/about/"
      }
    }
  };
}

export default async function AboutPage({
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
    <div>
      {/* Header Banner */}
      <section className="forge-stage-bg text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-500/15 border border-accent-500/40 text-amber-300 text-xs font-extrabold">
            <History className="w-4 h-4 text-accent-400" />
            <span>
              EST. {BUSINESS_INFO.establishedYear} · {BUSINESS_INFO.city.toUpperCase()}
            </span>
          </div>
          <SplitLineReveal
            immediate
            as="h1"
            lines={[t.aboutTitle]}
            className="font-heading font-extrabold text-3xl/[1.32] sm:text-5xl/[1.24] text-white"
          />
          <p className="text-slate-300 text-base sm:text-xl max-w-3xl">{t.aboutSubtitle}</p>
        </div>
      </section>

      {/* Story + Sticky Stacking Heritage Timeline (#2 + #6) */}
      <section className="py-16 sm:py-22 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 bg-white rounded-3xl border border-steel-200 p-7 sm:p-10 shadow-plate space-y-5">
            <div className="flex items-baseline gap-3 pb-4 border-b border-steel-200">
              <OdometerCounter
                value={1970}
                className="font-heading font-extrabold text-4xl text-navy-950"
              />
              <span className="text-xs font-extrabold uppercase tracking-wider text-accent-600">
                → PRESENT · {BUSINESS_INFO.city}
              </span>
            </div>

            <p className="text-navy-950 font-semibold text-base sm:text-lg leading-relaxed">
              {t.aboutP1}
            </p>
            <p className="text-steel-700 text-base sm:text-lg leading-relaxed">{t.aboutP2}</p>
            <p className="text-steel-700 text-base sm:text-lg leading-relaxed">{t.aboutP3}</p>

            <div className="pt-4 border-t border-steel-200">
              <h2 className="font-heading font-extrabold text-lg text-navy-950 mb-3">
                {t.aboutValuesTitle}
              </h2>
              <ul className="space-y-2.5">
                {[t.aboutValue1, t.aboutValue2, t.aboutValue3].map((val, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-steel-700 font-semibold text-sm sm:text-base"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <StickyStackDeck
              items={[
                {
                  badge: "1970",
                  subtitle: "FOUNDATION",
                  title: t.aboutTimeline1Title,
                  description: t.aboutTimeline1Desc
                },
                {
                  badge: "2017",
                  subtitle: "DEDICATED FASTENERS",
                  title: t.aboutTimeline2Title,
                  description: t.aboutTimeline2Desc,
                  dark: true
                },
                {
                  badge: "TODAY",
                  subtitle: "TVS AUTHORISED",
                  title: t.aboutTimeline3Title,
                  description: t.aboutTimeline3Desc
                }
              ]}
            />
          </div>
        </div>
      </section>

      <TvsCertificateSection lang={locale} />

      <section className="py-14 bg-white border-t border-steel-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <h2 className="font-heading font-extrabold text-2xl text-navy-950 text-center sm:text-left">
            {t.ctaBandTitle}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/${locale}/products/`}
              className="tactile-btn tactile-btn-lift min-h-[50px] px-6 py-3 rounded-2xl bg-accent-500 hover:bg-accent-600 text-white font-extrabold text-sm sm:text-base inline-flex items-center gap-2"
            >
              <span>{t.viewAllProducts}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:+91${BUSINESS_INFO.phones.primary}`}
              className="tactile-btn tactile-btn-lift min-h-[50px] px-5 py-3 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-extrabold text-sm sm:text-base inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-accent-400" />
              <span>{BUSINESS_INFO.phones.primary}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
