import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCatalogClient from "@/components/ProductCatalogClient";
import SplitLineReveal from "@/components/SplitLineReveal";
import { isValidLocale, type Locale } from "@/data/business";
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
    title: t.productsTitle,
    description: t.productsSubtitle,
    alternates: {
      canonical: `/${locale}/products/`,
      languages: {
        en: "/en/products/",
        te: "/te/products/",
        hi: "/hi/products/",
        "x-default": "/en/products/"
      }
    }
  };
}

export default async function ProductsPage({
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
            lines={[t.productsTitle]}
            className="font-heading font-extrabold text-3xl/[1.32] sm:text-4xl/[1.28] text-white"
          />
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl">{t.productsSubtitle}</p>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-80 rounded-3xl bg-white border border-steel-200 animate-pulse"
                  />
                ))}
              </div>
            }
          >
            <ProductCatalogClient lang={locale} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
