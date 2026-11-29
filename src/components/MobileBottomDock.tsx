"use client";

import React from "react";
import Link from "next/link";
import { Home, MessageCircle, PackageSearch, Phone } from "lucide-react";
import { BUSINESS_INFO, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

export default function MobileBottomDock({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-steel-200 shadow-[0_-8px_24px_rgba(11,31,58,0.10)] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-4 gap-1.5 p-2">
        <Link
          href={`/${lang}`}
          className="min-h-[52px] rounded-xl bg-steel-100 text-navy-900 border border-steel-200 font-extrabold text-xs flex flex-col items-center justify-center gap-1 active:scale-[0.98]"
        >
          <Home className="w-4 h-4 text-navy-800" />
          <span className="truncate max-w-[90%]">{t.navHome}</span>
        </Link>

        <Link
          href={`/${lang}/products`}
          className="min-h-[52px] rounded-xl bg-steel-100 text-navy-900 border border-steel-200 font-extrabold text-xs flex flex-col items-center justify-center gap-1 active:scale-[0.98]"
        >
          <PackageSearch className="w-4 h-4 text-accent-600" />
          <span className="truncate max-w-[90%]">{t.navProducts}</span>
        </Link>

        <a
          href={`tel:+91${BUSINESS_INFO.phones.primary}`}
          className="min-h-[52px] rounded-xl bg-navy-900 text-white font-extrabold text-xs flex flex-col items-center justify-center gap-1 active:scale-[0.98]"
        >
          <Phone className="w-4 h-4 text-accent-400" />
          <span>{t.navCall}</span>
        </a>

        <a
          href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[52px] rounded-xl bg-whatsapp-600 text-white font-extrabold text-xs flex flex-col items-center justify-center gap-1 active:scale-[0.98]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{t.navWhatsapp}</span>
        </a>
      </div>
    </div>
  );
}
