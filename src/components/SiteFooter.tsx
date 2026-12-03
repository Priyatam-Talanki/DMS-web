import React from "react";
import Link from "next/link";
import { ArrowUp, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import DmeLogo from "@/components/DmeLogo";
import { BUSINESS_INFO, SUPPORTED_LOCALES, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

export default function SiteFooter({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-slate-800 pb-24 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <DmeLogo light brandText={t.brandName} />
            <p className="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
              {t.footerAbout}
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-navy-900 border border-slate-800 text-xs font-bold text-amber-300">
              <ShieldCheck className="w-4 h-4 text-accent-400 shrink-0" />
              <span>{t.tvsBadge}</span>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-heading font-extrabold text-white text-base">
              {t.footerQuickLinks}
            </h2>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <Link href={`/${lang}/`} className="hover:text-accent-400 transition-colors">
                  {t.navHome}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/products/`}
                  className="hover:text-accent-400 transition-colors"
                >
                  {t.navProducts}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/about/`} className="hover:text-accent-400 transition-colors">
                  {t.navAbout}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/enquiry/`}
                  className="hover:text-accent-400 transition-colors"
                >
                  {t.navEnquiry}
                </Link>
              </li>
            </ul>

            <div className="pt-3 flex flex-wrap gap-2">
              {SUPPORTED_LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={`/${loc}/`}
                  className={`tactile-btn px-3 py-1 rounded-lg text-xs font-bold border ${
                    loc === lang
                      ? "bg-accent-500 text-white border-accent-500"
                      : "bg-navy-900 text-slate-300 border-slate-700"
                  }`}
                >
                  {TRANSLATIONS[loc].langName}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-heading font-extrabold text-white text-base">
              {t.footerContactHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-accent-400 mt-1 shrink-0" />
                <div className="space-y-1 font-bold text-white">
                  <a href={`tel:+91${BUSINESS_INFO.phones.primary}`} className="block hover:text-accent-400">
                    +91 {BUSINESS_INFO.phones.primary}
                  </a>
                  <a href={`tel:+91${BUSINESS_INFO.phones.secondary}`} className="block hover:text-accent-400">
                    +91 {BUSINESS_INFO.phones.secondary}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-emerald-300 hover:underline"
                >
                  {t.navWhatsapp}: +91 {BUSINESS_INFO.phones.primary}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent-400 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white break-all">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-accent-400 shrink-0" />
                <span>{BUSINESS_INFO.workingHours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent-400 mt-1 shrink-0" />
                <span>
                  {BUSINESS_INFO.address
                    ? `${BUSINESS_INFO.address}, ${BUSINESS_INFO.city}, ${BUSINESS_INFO.state}`
                    : `${BUSINESS_INFO.city}, ${BUSINESS_INFO.state}, ${BUSINESS_INFO.country}`}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.footerCopyright}</p>
          <a
            href="#top"
            className="tactile-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 border border-slate-800 text-slate-200 font-semibold"
          >
            <ArrowUp className="w-3.5 h-3.5 text-accent-400" />
            <span>{t.scrollToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
