import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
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
    title: t.enquiryPageTitle,
    description: t.enquiryPageSubtitle,
    alternates: {
      canonical: `/${locale}/enquiry`,
      languages: {
        en: "/en/enquiry",
        te: "/te/enquiry",
        hi: "/hi/enquiry",
        "x-default": "/en/enquiry"
      }
    }
  };
}

export default async function EnquiryPage({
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
    <div className="bg-[#F5F4EF] pt-36 pb-28">
      <div className="max-w-[1280px] mx-auto px-10 grid grid-cols-12 gap-14 items-start">
        <div className="col-span-5 space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.26em] text-accent-600 block">
              {BUSINESS_INFO.city} · {BUSINESS_INFO.state}
            </span>
            <h1 className="font-heading font-extrabold text-4xl/[1.24] xl:text-5xl/[1.2] text-neutral-950">
              {t.enquiryPageTitle}
            </h1>
            <p className="text-neutral-600 text-base leading-relaxed">{t.enquiryPageSubtitle}</p>
          </div>

          <div className="space-y-4 pt-4 border-t border-neutral-900/10 text-base">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-neutral-400 block">
                Direct Lines
              </span>
              <a
                href={`tel:+91${BUSINESS_INFO.phones.primary}`}
                className="font-heading font-extrabold text-2xl text-neutral-950 hover:text-accent-600 block mt-1"
              >
                +91 {BUSINESS_INFO.phones.primary}
              </a>
              <a
                href={`tel:+91${BUSINESS_INFO.phones.secondary}`}
                className="font-heading font-extrabold text-2xl text-neutral-950 hover:text-accent-600 block"
              >
                +91 {BUSINESS_INFO.phones.secondary}
              </a>
            </div>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-neutral-400 block">
                Email
              </span>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="font-semibold text-neutral-800 hover:text-accent-600 block mt-1"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-neutral-400 block">
                {t.hoursLabel}
              </span>
              <p className="font-semibold text-neutral-800 mt-1">{BUSINESS_INFO.workingHours}</p>
            </div>
          </div>
        </div>

        <div className="col-span-7">
          <EnquiryForm lang={locale} />
        </div>
      </div>
    </div>
  );
}
