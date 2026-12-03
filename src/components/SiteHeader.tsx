"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, MessageCircle, Phone, ShieldCheck, X } from "lucide-react";
import DmeLogo from "@/components/DmeLogo";
import { BUSINESS_INFO, SUPPORTED_LOCALES, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

function saveLanguageCookie(value: Locale, days = 90) {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `dme_lang=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

const LOCALE_LABELS: Record<Locale, { short: string; full: string }> = {
  en: { short: "EN", full: "English" },
  te: { short: "తె", full: "తెలుగు" },
  hi: { short: "हि", full: "हिन्दी" }
};

export default function SiteHeader({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];
  const pathname = usePathname() || `/${lang}/`;
  const router = useRouter();
  const [sheetOpen, setSheetOpen] = useState(false);

  const navLinks = [
    { href: `/${lang}/`, label: t.navHome, exact: true },
    { href: `/${lang}/products/`, label: t.navProducts, exact: false },
    { href: `/${lang}/about/`, label: t.navAbout, exact: false },
    { href: `/${lang}/enquiry/`, label: t.navEnquiry, exact: false }
  ];

  useEffect(() => {
    document.documentElement.lang = lang;
    const timer = setTimeout(() => {
      router.prefetch(`/${lang}/`);
      router.prefetch(`/${lang}/products/`);
      router.prefetch(`/${lang}/about/`);
      router.prefetch(`/${lang}/enquiry/`);
    }, 300);
    return () => clearTimeout(timer);
  }, [lang, router]);

  useEffect(() => {
    setSheetOpen(false);
  }, [pathname]);

  const buildLocaleHref = (targetLocale: Locale) => {
    const segments = pathname.split("/");
    if (
      segments.length > 1 &&
      (segments[1] === "en" || segments[1] === "te" || segments[1] === "hi")
    ) {
      segments[1] = targetLocale;
      const joined = segments.join("/") || `/${targetLocale}/`;
      return joined.endsWith("/") ? joined : `${joined}/`;
    }
    return `/${targetLocale}/`;
  };

  const isActive = (href: string, exact: boolean) => {
    const cleanPath = pathname.replace(/\/+$/, "") || "/";
    const cleanHref = href.replace(/\/+$/, "") || "/";
    if (exact) return cleanPath === cleanHref;
    return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 precision-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] sm:h-[74px] flex items-center justify-between gap-3">
          <Link href={`/${lang}/`} prefetch={true} className="tactile-btn shrink-0">
            <DmeLogo brandText={t.brandName} />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href, link.exact);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  onMouseEnter={() => router.prefetch(link.href)}
                  className={`tactile-btn relative min-h-[42px] px-4 py-2 rounded-xl font-bold text-[15px] flex items-center ${
                    active
                      ? "text-navy-950 bg-steel-100"
                      : "text-steel-600 hover:text-navy-950 hover:bg-steel-50"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1.5 left-4 right-4 h-0.5 rounded-full bg-accent-500"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Compact Language Switch + Call/WhatsApp + Mobile Sheet Trigger */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center p-1 rounded-xl bg-steel-100 border border-steel-200"
            >
              {SUPPORTED_LOCALES.map((loc) => {
                const active = loc === lang;
                return (
                  <Link
                    key={loc}
                    href={buildLocaleHref(loc)}
                    onClick={() => saveLanguageCookie(loc)}
                    className={`tactile-btn min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-extrabold flex items-center ${
                      active ? "bg-navy-900 text-white shadow-xs" : "text-steel-700"
                    }`}
                  >
                    {LOCALE_LABELS[loc].short}
                  </Link>
                );
              })}
            </div>

            <a
              href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn tactile-btn-lift hidden md:inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-whatsapp-600 hover:bg-whatsapp-700 text-white font-bold text-sm shadow-xs"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{t.navWhatsapp}</span>
            </a>

            <a
              href={`tel:+91${BUSINESS_INFO.phones.primary}`}
              className="tactile-btn tactile-btn-lift hidden sm:inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow-xs"
            >
              <Phone className="w-4 h-4 text-accent-400 shrink-0" />
              <span>{BUSINESS_INFO.phones.primary}</span>
            </a>

            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-expanded={sheetOpen}
              aria-label={t.navMenu}
              className="tactile-btn lg:hidden min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-navy-900 text-white inline-flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ANIMATION #7 — Native Mobile Bottom-Sheet Menu */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.navMenu}
        >
          <div
            className="bottom-sheet-backdrop fixed inset-0 bg-navy-950/60 backdrop-blur-xs"
            onClick={() => setSheetOpen(false)}
          />

          <div className="bottom-sheet-panel relative z-10 w-full bg-white rounded-t-3xl shadow-2xl border-t border-steel-200 p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] space-y-5 max-h-[88vh] overflow-y-auto">
            {/* Native Bottom-Sheet Drag Handle Pill */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-accent-600">
                <ShieldCheck className="w-4 h-4" />
                <span>{t.tvsBadge}</span>
              </span>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label={t.navCloseMenu}
                className="tactile-btn min-h-[40px] min-w-[40px] rounded-xl bg-steel-100 text-navy-900 inline-flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="grid grid-cols-1 gap-2" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const active = isActive(link.href, link.exact);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`tactile-btn min-h-[52px] px-4 py-3 rounded-2xl font-extrabold text-base flex items-center justify-between ${
                      active
                        ? "bg-navy-900 text-white"
                        : "bg-steel-50 text-navy-900 border border-steel-200/80"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && <span className="w-2.5 h-2.5 rounded-full bg-accent-400" />}
                  </Link>
                );
              })}
            </nav>

            {/* Full Language Selector */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-steel-200">
              {SUPPORTED_LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={buildLocaleHref(loc)}
                  onClick={() => saveLanguageCookie(loc)}
                  className={`tactile-btn min-h-[46px] rounded-xl font-bold text-sm flex items-center justify-center border ${
                    loc === lang
                      ? "bg-accent-500 text-white border-accent-500"
                      : "bg-white text-navy-900 border-steel-300"
                  }`}
                >
                  {LOCALE_LABELS[loc].full}
                </Link>
              ))}
            </div>

            {/* Direct Office Lines */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={`tel:+91${BUSINESS_INFO.phones.primary}`}
                className="tactile-btn min-h-[50px] rounded-2xl bg-navy-900 text-white font-bold text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-accent-400" />
                <span>{BUSINESS_INFO.phones.primary}</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn min-h-[50px] rounded-2xl bg-whatsapp-600 text-white font-bold text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.navWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
