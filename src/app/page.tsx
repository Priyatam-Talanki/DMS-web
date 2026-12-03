"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isValidLocale, type Locale } from "@/data/business";

function detectPreferredLocale(): Locale {
  if (typeof document !== "undefined") {
    const match = document.cookie.match(/(?:^|; )dme_lang=([^;]*)/);
    const saved = match ? decodeURIComponent(match[1]) : null;
    if (saved && isValidLocale(saved)) return saved;
  }
  if (typeof navigator !== "undefined" && navigator.language) {
    const lower = navigator.language.toLowerCase();
    if (lower.startsWith("te")) return "te";
    if (lower.startsWith("hi")) return "hi";
  }
  return "en";
}

export default function RootEntryPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/${detectPreferredLocale()}/`);
  }, [router]);

  return <div className="min-h-screen bg-[#060D18]" />;
}
