import type { MetadataRoute } from "next";
import { SUPPORTED_LOCALES } from "@/data/business";
import { PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of SUPPORTED_LOCALES) {
    entries.push(
      {
        url: `${baseUrl}/${lang}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 1
      },
      {
        url: `${baseUrl}/${lang}/products`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9
      },
      {
        url: `${baseUrl}/${lang}/about`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7
      },
      {
        url: `${baseUrl}/${lang}/enquiry`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8
      }
    );

    for (const product of PRODUCTS) {
      entries.push({
        url: `${baseUrl}/${lang}/products/${product.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8
      });
    }
  }

  return entries;
}
