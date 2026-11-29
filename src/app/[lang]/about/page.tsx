import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import Tilt3DCard from "@/components/Tilt3DCard";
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
      canonical: `/${locale}/about`,
      languages: {
        en: "/en/about",
        te: "/te/about",
        hi: "/hi/about",
        "x-default": "/en/about"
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

  const milestones = [
    { year: "1970", title: t.aboutTimeline1Title, desc: t.aboutTimeline1Desc },
    { year: "2017", title: t.aboutTimeline2Title, desc: t.aboutTimeline2Desc },
    { year: "TODAY", title: t.aboutTimeline3Title, desc: t.aboutTimeline3Desc }
  ];

  return (
    <div className="bg-[#F5F4EF] pt-36 pb-28">
      <div className="max-w-[1280px] mx-auto px-10 space-y-20">
        <ScrollReveal className="max-w-3xl space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-[0.26em] text-accent-600 block">
            EST. {BUSINESS_INFO.establishedYear} · {BUSINESS_INFO.city}
          </span>
          <h1 className="font-heading font-extrabold text-5xl/[1.2] text-neutral-950">
            {t.aboutTitle}
          </h1>
          <p className="text-xl text-neutral-600 leading-relaxed">{t.aboutSubtitle}</p>
        </ScrollReveal>

        <div className="grid grid-cols-3 gap-8">
          {milestones.map((m, idx) => (
            <ScrollReveal key={m.year} delayMs={idx * 70}>
              <Tilt3DCard className="h-full p-9 rounded-[28px] bg-white border border-neutral-900/[0.08] shadow-sm space-y-4">
                <span className="inline-block px-3.5 py-1 rounded-full bg-neutral-950 text-white font-mono text-xs font-extrabold">
                  {m.year}
                </span>
                <h2 className="font-heading font-extrabold text-2xl/[1.28] text-neutral-950">
                  {m.title}
                </h2>
                <p className="text-neutral-600 text-base leading-relaxed">{m.desc}</p>
              </Tilt3DCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="rounded-[32px] bg-[#070B12] text-white p-14 grid grid-cols-12 gap-12 items-center">
          <div className="col-span-7 space-y-5 text-lg text-slate-300 leading-relaxed">
            <p className="text-white font-semibold">{t.aboutP1}</p>
            <p>{t.aboutP2}</p>
            <p>{t.aboutP3}</p>
          </div>
          <div className="col-span-5 border-l border-white/10 pl-12 space-y-4">
            <h3 className="font-heading font-extrabold text-xl text-accent-400">
              {t.aboutValuesTitle}
            </h3>
            <ul className="space-y-3 text-slate-200 text-base">
              <li>— {t.aboutValue1}</li>
              <li>— {t.aboutValue2}</li>
              <li>— {t.aboutValue3}</li>
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
