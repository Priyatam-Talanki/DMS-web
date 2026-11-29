"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  MessageCircle,
  Package,
  Phone,
  Ruler,
  ShieldCheck
} from "lucide-react";
import Tilt3DCard from "@/components/Tilt3DCard";
import { BUSINESS_INFO, type Locale } from "@/data/business";
import { getLocalizedText, PRODUCTS, type ProductItem } from "@/data/products";
import { TRANSLATIONS } from "@/data/translations";

export default function ProductDetailClient({
  product,
  lang
}: {
  product: ProductItem;
  lang: Locale;
}) {
  const t = TRANSLATIONS[lang];

  const pName = getLocalizedText(product.name, lang);
  const pDesc = getLocalizedText(product.fullDescription, lang);
  const pPack = getLocalizedText(product.packaging, lang);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  const directWhatsAppText = `Hello ${BUSINESS_INFO.name}, I would like more information about ${pName}.`;

  return (
    <div className="space-y-12">
      {/* Top Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/${lang}/products/`}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white border border-steel-200 text-navy-900 font-bold text-sm hover:border-navy-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.backToProducts}</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-accent-600 bg-accent-500/10 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-4 h-4" />
          <span>{t.tvsBadge}</span>
        </span>
      </div>

      {/* Portfolio Product Showcase & Specification Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden bg-white border border-steel-200 shadow-plate">
            <Image
              src={product.image}
              alt={pName}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-white border border-steel-200 p-6 sm:p-8 shadow-plate space-y-6">
          <div className="space-y-2.5">
            <h1 className="font-heading font-extrabold text-2xl/[1.32] sm:text-3xl/[1.3] text-navy-950">
              {pName}
            </h1>
            <p className="text-steel-600 text-base leading-relaxed">{pDesc}</p>
          </div>

          {/* Technical Specification Matrix */}
          <div className="space-y-4 pt-2 border-t border-steel-200">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-steel-500 flex items-center gap-1.5 mb-2">
                <Ruler className="w-3.5 h-3.5 text-accent-600" />
                {t.sizesLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <span
                    key={sz}
                    className="px-3.5 py-1.5 rounded-xl bg-steel-50 border border-steel-200 text-navy-950 text-xs sm:text-sm font-extrabold"
                  >
                    {sz}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-steel-50 border border-steel-200">
                <span className="text-xs font-extrabold uppercase tracking-wider text-steel-500 block mb-1">
                  {t.gradesLabel}
                </span>
                <p className="font-heading font-extrabold text-navy-950 text-base">
                  {product.grades.join(" · ")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-steel-50 border border-steel-200">
                <span className="text-xs font-extrabold uppercase tracking-wider text-steel-500 flex items-center gap-1.5 mb-1">
                  <Layers className="w-3.5 h-3.5 text-accent-600" />
                  {t.materialLabel}
                </span>
                <p className="font-heading font-extrabold text-navy-950 text-base">
                  {product.materials
                    .map((m) => (m === "zinc-plated" ? t.filterZincPlated : t.filterMildSteel))
                    .join(" · ")}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-steel-50 border border-steel-200">
              <span className="text-xs font-extrabold uppercase tracking-wider text-steel-500 flex items-center gap-1.5 mb-1">
                <Package className="w-3.5 h-3.5 text-accent-600" />
                {t.packagingLabel}
              </span>
              <p className="font-heading font-extrabold text-navy-950 text-base">{pPack}</p>
            </div>
          </div>

          {/* Direct Office Contact Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href={`tel:+91${BUSINESS_INFO.phones.primary}`}
              className="min-h-[52px] px-5 py-3 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-accent-400 shrink-0" />
              <span>{t.heroCallPrimary}</span>
            </a>

            <a
              href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}?text=${encodeURIComponent(
                directWhatsAppText
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[52px] px-5 py-3 rounded-2xl bg-whatsapp-600 hover:bg-whatsapp-700 text-white font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>{t.navWhatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* More From Our Portfolio */}
      <div className="pt-8 border-t border-steel-200 space-y-6">
        <h2 className="font-heading font-extrabold text-2xl text-navy-950">
          {t.relatedProductsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((rel) => {
            const rName = getLocalizedText(rel.name, lang);
            return (
              <Link key={rel.slug} href={`/${lang}/products/${rel.slug}/`} className="block group">
                <Tilt3DCard className="h-full rounded-3xl bg-white border border-steel-200 hover:border-navy-700 shadow-plate overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] bg-steel-100 border-b border-steel-200">
                    <Image
                      src={rel.image}
                      alt={rName}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex items-center justify-between gap-3">
                    <h3 className="font-heading font-extrabold text-base text-navy-950 group-hover:text-accent-600">
                      {rName}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-steel-500 group-hover:text-accent-600 shrink-0" />
                  </div>
                </Tilt3DCard>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
