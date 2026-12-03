import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MobileBottomDock from "@/components/MobileBottomDock";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BUSINESS_INFO, isValidLocale, SUPPORTED_LOCALES, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "en";
  const t = TRANSLATIONS[locale];

  return {
    title: `${t.brandName} | ${t.tvsBadge}`,
    description: t.heroLead,
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        en: "/en/",
        te: "/te/",
        hi: "/hi/",
        "x-default": "/en/"
      }
    },
    openGraph: {
      title: `${t.brandName} – ${BUSINESS_INFO.city}`,
      description: t.tagline,
      locale
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const t = TRANSLATIONS[lang];

  return (
    <div id="top" lang={lang} className="min-h-screen flex flex-col bg-surface text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-accent-500 focus:text-white focus:font-bold"
      >
        {t.skipToContent}
      </a>
      <SiteHeader lang={lang} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter lang={lang} />
      <MobileBottomDock lang={lang} />
    </div>
  );
}
