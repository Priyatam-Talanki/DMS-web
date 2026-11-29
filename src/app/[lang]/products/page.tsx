import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCatalogClient from "@/components/ProductCatalogClient";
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
      canonical: `/${locale}/products`,
      languages: {
        en: "/en/products",
        te: "/te/products",
        hi: "/hi/products",
        "x-default": "/en/products"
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
    <div className="bg-[#F5F4EF] pt-32 pb-24">
      <div className="max-w-[1380px] mx-auto px-10 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-accent-600">
            {t.tvsBadge}
          </p>
          <h1 className="font-heading font-extrabold text-4xl/[1.24] xl:text-5xl/[1.2] text-neutral-950">
            {t.productsTitle}
          </h1>
          <p className="text-neutral-600 text-lg">{t.productsSubtitle}</p>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-80 rounded-3xl bg-white animate-pulse" />
              ))}
            </div>
          }
        >
          <ProductCatalogClient lang={locale} />
        </Suspense>
      </div>
    </div>
  );
}
