"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/translations";

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? "bg-white border-navy-800 shadow-plate"
                : "bg-white border-steel-200 hover:border-steel-300"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full min-h-[60px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4"
            >
              <span className="font-heading font-extrabold text-navy-900 text-base sm:text-lg">
                {faq.question}
              </span>
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ${
                  isOpen ? "bg-accent-500 text-white rotate-180" : "bg-steel-100 text-navy-900"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-1 text-steel-700 text-sm sm:text-base leading-relaxed border-t border-steel-100">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
