"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Filter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import Tilt3DCard from "@/components/Tilt3DCard";
import type { Locale } from "@/data/business";
import {
  getLocalizedText,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type CategorySlug,
  type MaterialType
} from "@/data/products";
import { TRANSLATIONS } from "@/data/translations";

function isCategorySlug(val: string | null): val is CategorySlug {
  if (!val) return false;
  return PRODUCT_CATEGORIES.some((c) => c.slug === val);
}

function isMaterialType(val: string | null): val is MaterialType {
  return val === "mild-steel" || val === "zinc-plated";
}

export default function ProductCatalogClient({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(() => searchParams.get("q") || "");
  const [material, setMaterial] = useState<"all" | MaterialType>(() => {
    const m = searchParams.get("material");
    return isMaterialType(m) ? m : "all";
  });
  const [category, setCategory] = useState<"all" | CategorySlug>(() => {
    const c = searchParams.get("category");
    return isCategorySlug(c) ? c : "all";
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const c = searchParams.get("category");
    if (isCategorySlug(c)) {
      setCategory(c);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (material !== "all" && !p.materials.includes(material)) return false;
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const haystack = [
        p.name.en,
        p.name.te,
        p.name.hi,
        p.shortDescription.en,
        p.shortDescription.te,
        p.shortDescription.hi,
        p.sizes.join(" "),
        p.grades.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [search, material, category]);

  const clearAll = () => {
    setSearch("");
    setMaterial("all");
    setCategory("all");
  };

  const hasActiveFilters = search.trim() !== "" || material !== "all" || category !== "all";

  return (
    <div className="space-y-6">
      {/* Search & Portfolio Filter Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-steel-200 shadow-plate space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-steel-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full min-h-[50px] pl-11 pr-4 py-2.5 rounded-2xl border-2 border-steel-200 bg-steel-50 focus:bg-white text-navy-950 font-medium focus:border-navy-800 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden min-h-[50px] px-5 py-2.5 rounded-2xl bg-navy-900 text-white font-bold text-sm inline-flex items-center justify-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4 text-accent-400" />
            <span>{t.openFilters}</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="min-h-[50px] px-4 py-2.5 rounded-2xl border border-steel-300 bg-white hover:bg-steel-100 text-navy-900 font-bold text-sm inline-flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.clearFilters}</span>
            </button>
          )}
        </div>

        {/* Horizontal Category Chips on Mobile/Tablet */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:hidden">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
              category === "all"
                ? "bg-navy-900 text-white border-navy-900"
                : "bg-steel-50 text-navy-900 border-steel-200"
            }`}
          >
            {t.filterAllCategories}
          </button>
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = category === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                  active
                    ? "bg-accent-500 text-white border-accent-500"
                    : "bg-steel-50 text-navy-900 border-steel-200"
                }`}
              >
                {getLocalizedText(cat.name, lang)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Desktop Sticky Portfolio Filter Rail */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 bg-white rounded-3xl border border-steel-200 p-5 shadow-plate space-y-6">
          <div className="flex items-center justify-between border-b border-steel-200 pb-3">
            <span className="font-heading font-extrabold text-navy-950 text-base inline-flex items-center gap-2">
              <Filter className="w-4 h-4 text-accent-500" />
              {t.filtersHeading}
            </span>
            <span className="text-xs font-bold text-steel-500">
              {filtered.length} {t.resultsCount}
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-steel-500 mb-2">
              {t.categoriesTitle}
            </p>
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`w-full min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-bold text-left flex items-center justify-between transition-colors ${
                category === "all"
                  ? "bg-navy-900 text-white"
                  : "text-steel-700 hover:bg-steel-100"
              }`}
            >
              <span>{t.filterAllCategories}</span>
              <span className="text-xs opacity-80">{PRODUCTS.length}</span>
            </button>
            {PRODUCT_CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
              const active = category === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setCategory(cat.slug)}
                  className={`w-full min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-bold text-left flex items-center justify-between transition-colors ${
                    active ? "bg-accent-500 text-white" : "text-steel-700 hover:bg-steel-100"
                  }`}
                >
                  <span className="truncate pr-2">{getLocalizedText(cat.name, lang)}</span>
                  <span className="text-xs opacity-85">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-1.5 pt-3 border-t border-steel-200">
            <p className="text-xs font-extrabold uppercase tracking-wider text-steel-500 mb-2">
              {t.materialLabel}
            </p>
            {(
              [
                { id: "all", label: t.filterAllMaterials },
                { id: "mild-steel", label: t.filterMildSteel },
                { id: "zinc-plated", label: t.filterZincPlated }
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMaterial(m.id)}
                className={`w-full min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-bold text-left transition-colors ${
                  material === m.id ? "bg-navy-900 text-white" : "text-steel-700 hover:bg-steel-100"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Product Portfolio Showcase Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-steel-200 text-center space-y-4 shadow-plate">
              <p className="text-navy-900 font-extrabold text-lg">{t.noProductsFound}</p>
              <button
                type="button"
                onClick={clearAll}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-accent-500 text-white font-bold text-sm"
              >
                {t.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((product) => {
                const pName = getLocalizedText(product.name, lang);
                const pDesc = getLocalizedText(product.shortDescription, lang);

                return (
                  <article key={product.slug} className="h-full">
                    <Link
                      href={`/${lang}/products/${product.slug}/`}
                      className="block h-full group"
                    >
                      <Tilt3DCard className="h-full rounded-3xl bg-white border border-steel-200 hover:border-navy-700 shadow-plate hover:shadow-plate-hover transition-shadow flex flex-col">
                        <div className="relative aspect-[16/10] w-full bg-steel-100 border-b border-steel-200 overflow-hidden">
                          <Image
                            src={product.image}
                            alt={pName}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 420px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                            {product.grades.slice(0, 2).map((g) => (
                              <span
                                key={g}
                                className="px-2.5 py-0.5 rounded-full bg-navy-950/85 text-amber-300 text-[11px] font-extrabold backdrop-blur-xs"
                              >
                                {g}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                          <div className="space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              {product.materials.includes("mild-steel") && (
                                <span className="px-2.5 py-0.5 rounded-md bg-steel-100 border border-steel-200 text-navy-900 text-xs font-bold">
                                  {t.filterMildSteel}
                                </span>
                              )}
                              {product.materials.includes("zinc-plated") && (
                                <span className="px-2.5 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-navy-900 text-xs font-bold">
                                  {t.filterZincPlated}
                                </span>
                              )}
                            </div>

                            <h2 className="font-heading font-extrabold text-xl/[1.32] text-navy-950 group-hover:text-accent-600 transition-colors">
                              {pName}
                            </h2>

                            <p className="text-sm text-steel-600 leading-relaxed">{pDesc}</p>

                            <div className="p-3 rounded-xl bg-steel-50 border border-steel-200/80 text-xs">
                              <span className="font-extrabold text-navy-900">{t.sizesLabel}: </span>
                              <span className="text-steel-700 font-medium">
                                {product.sizes.join(", ")}
                              </span>
                            </div>
                          </div>

                          <div className="min-h-[48px] px-4 py-2.5 rounded-xl bg-navy-900 group-hover:bg-accent-500 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors">
                            <span>{t.viewDetails}</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </Tilt3DCard>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom-Sheet Filter Drawer (#7) */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end" role="dialog" aria-modal="true">
          <div
            className="bottom-sheet-backdrop fixed inset-0 bg-navy-950/60 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="bottom-sheet-panel relative z-10 max-h-[85vh] bg-white rounded-t-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] overflow-y-auto space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-steel-200 pb-3">
              <h2 className="font-heading font-extrabold text-lg text-navy-950">
                {t.filtersHeading}
              </h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="min-h-[42px] px-3 rounded-xl bg-steel-100 text-navy-900 font-bold text-sm inline-flex items-center gap-1"
              >
                <X className="w-4 h-4" />
                <span>{t.closeFilters}</span>
              </button>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-steel-500 mb-2">
                {t.materialLabel}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "all", label: t.filterAllMaterials },
                    { id: "mild-steel", label: t.filterMildSteel },
                    { id: "zinc-plated", label: t.filterZincPlated }
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMaterial(m.id)}
                    className={`min-h-[46px] px-2.5 py-2 rounded-xl text-xs font-extrabold border ${
                      material === m.id
                        ? "bg-navy-900 text-white border-navy-900"
                        : "bg-white text-navy-900 border-steel-300"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-steel-500 mb-2">
                {t.categoriesTitle}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCategory("all")}
                  className={`min-h-[46px] px-3 py-2 rounded-xl text-xs font-extrabold border ${
                    category === "all"
                      ? "bg-accent-500 text-white border-accent-500"
                      : "bg-steel-50 text-navy-900 border-steel-200"
                  }`}
                >
                  {t.filterAllCategories}
                </button>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setCategory(cat.slug)}
                    className={`min-h-[46px] px-3 py-2 rounded-xl text-xs font-extrabold border ${
                      category === cat.slug
                        ? "bg-accent-500 text-white border-accent-500"
                        : "bg-steel-50 text-navy-900 border-steel-200"
                    }`}
                  >
                    {getLocalizedText(cat.name, lang)}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="w-full min-h-[50px] rounded-2xl bg-navy-900 text-white font-extrabold text-base"
            >
              {t.closeFilters} ({filtered.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
