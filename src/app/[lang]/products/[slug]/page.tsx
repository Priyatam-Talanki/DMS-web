import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { BUSINESS_INFO, isValidLocale, SUPPORTED_LOCALES, type Locale } from "@/data/business";
import { getLocalizedText, PRODUCTS } from "@/data/products";
import { TRANSLATIONS } from "@/data/translations";

export function generateStaticParams() {
  const params: Array<{ lang: Locale; slug: string }> = [];
  for (const lang of SUPPORTED_LOCALES) {
    for (const product of PRODUCTS) {
      params.push({ lang, slug: product.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "en";
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};

  const pName = getLocalizedText(product.name, locale);
  const pDesc = getLocalizedText(product.shortDescription, locale);

  return {
    title: pName,
    description: pDesc,
    alternates: {
      canonical: `/${locale}/products/${slug}`,
      languages: {
        en: `/en/products/${slug}`,
        te: `/te/products/${slug}`,
        hi: `/hi/products/${slug}`,
        "x-default": `/en/products/${slug}`
      }
    },
    openGraph: {
      title: `${pName} | ${BUSINESS_INFO.name}`,
      description: pDesc,
      images: [{ url: product.image }]
    }
  };
}

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  const locale: Locale = lang;
  const t = TRANSLATIONS[locale];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const pName = getLocalizedText(product.name, locale);
  const pDesc = getLocalizedText(product.fullDescription, locale);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pName,
    description: pDesc,
    image: `${siteUrl}${product.image}`,
    brand: {
      "@type": "Brand",
      name: "TVS / Standard Wholesale"
    },
    manufacturer: {
      "@type": "Organization",
      name: BUSINESS_INFO.name
    }
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t.navHome,
        item: `${siteUrl}/${locale}`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.navProducts,
        item: `${siteUrl}/${locale}/products`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: pName,
        item: `${siteUrl}/${locale}/products/${slug}`
      }
    ]
  };

  return (
    <section className="py-10 sm:py-14 bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProductDetailClient product={product} lang={locale} />
      </div>
    </section>
  );
}
