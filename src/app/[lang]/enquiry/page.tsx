import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import SplitLineReveal from "@/components/SplitLineReveal";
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
      canonical: `/${locale}/enquiry/`,
      languages: {
        en: "/en/enquiry/",
        te: "/te/enquiry/",
        hi: "/hi/enquiry/",
        "x-default": "/en/enquiry/"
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
    <div>
      <section className="forge-stage-bg text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <p className="text-xs font-extrabold uppercase tracking-widest text-accent-400">
            {t.tvsBadge}
          </p>
          <SplitLineReveal
            immediate
            as="h1"
            lines={[t.enquiryPageTitle]}
            className="font-heading font-extrabold text-3xl/[1.32] sm:text-4xl/[1.28] text-white"
          />
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl">{t.enquiryPageSubtitle}</p>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-3xl bg-navy-950 text-white border border-slate-800 p-6 sm:p-8 shadow-forge">
            <h2 className="font-heading font-extrabold text-xl text-white mb-5">
              {t.contactDetailsHeading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href={`tel:+91${BUSINESS_INFO.phones.primary}`}
                className="tactile-btn p-4 rounded-2xl bg-navy-900 border border-slate-800 hover:border-accent-500 space-y-1"
              >
                <Phone className="w-5 h-5 text-accent-400 mb-1" />
                <span className="text-xs text-slate-400 block">Primary Line</span>
                <span className="font-heading font-extrabold text-base text-white block">
                  +91 {BUSINESS_INFO.phones.primary}
                </span>
              </a>

              <a
                href={`tel:+91${BUSINESS_INFO.phones.secondary}`}
                className="tactile-btn p-4 rounded-2xl bg-navy-900 border border-slate-800 hover:border-accent-500 space-y-1"
              >
                <Phone className="w-5 h-5 text-accent-400 mb-1" />
                <span className="text-xs text-slate-400 block">Secondary Line</span>
                <span className="font-heading font-extrabold text-base text-white block">
                  +91 {BUSINESS_INFO.phones.secondary}
                </span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn p-4 rounded-2xl bg-navy-900 border border-slate-800 hover:border-emerald-500 space-y-1"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400 mb-1" />
                <span className="text-xs text-slate-400 block">{t.navWhatsapp}</span>
                <span className="font-heading font-extrabold text-base text-emerald-300 block">
                  +91 {BUSINESS_INFO.phones.primary}
                </span>
              </a>

              <div className="p-4 rounded-2xl bg-navy-900 border border-slate-800 space-y-1">
                <Clock className="w-5 h-5 text-amber-400 mb-1" />
                <span className="text-xs text-slate-400 block">{t.hoursLabel}</span>
                <span className="font-heading font-extrabold text-sm text-white block">
                  {BUSINESS_INFO.workingHours}
                </span>
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-slate-800 flex flex-wrap items-center gap-6 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent-400" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </span>

              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent-400" />
                <span>
                  {BUSINESS_INFO.address
                    ? `${BUSINESS_INFO.address}, ${BUSINESS_INFO.city}, ${BUSINESS_INFO.state}`
                    : `${BUSINESS_INFO.city}, ${BUSINESS_INFO.state}, ${BUSINESS_INFO.country}`}
                </span>
              </span>

              {BUSINESS_INFO.gstNumber && (
                <span>
                  {t.gstLabel}:{" "}
                  <strong className="text-white font-mono">{BUSINESS_INFO.gstNumber}</strong>
                </span>
              )}
            </div>
          </div>

          <EnquiryForm lang={locale} />
        </div>
      </section>
    </div>
  );
}
