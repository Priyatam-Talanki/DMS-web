import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TRANSLATIONS } from "@/data/translations";

export default function NotFoundPage() {
  const t = TRANSLATIONS.en;

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white border border-steel-200 rounded-2xl p-8 text-center shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wider text-accent-600 mb-2">404</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mb-3">
          {t.notFoundTitle}
        </h1>
        <p className="text-steel-600 mb-6">{t.notFoundDesc}</p>
        <Link
          href="/en"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.notFoundBackHome}</span>
        </Link>
      </div>
    </div>
  );
}
