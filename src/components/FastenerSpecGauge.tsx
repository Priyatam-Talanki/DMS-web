"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Ruler, Wrench } from "lucide-react";
import type { Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

interface MetricSizeSpec {
  size: string;
  diameterMm: number;
  pitchMm: string;
  spannerMm: number;
  finishNote: string;
}

const METRIC_SPECS: MetricSizeSpec[] = [
  { size: "M6", diameterMm: 6, pitchMm: "1.00 mm", spannerMm: 10, finishNote: "MS & Zinc-Plated" },
  { size: "M8", diameterMm: 8, pitchMm: "1.25 mm", spannerMm: 13, finishNote: "MS & Zinc-Plated" },
  { size: "M10", diameterMm: 10, pitchMm: "1.50 mm", spannerMm: 16, finishNote: "MS & Zinc-Plated" },
  { size: "M12", diameterMm: 12, pitchMm: "1.75 mm", spannerMm: 18, finishNote: "MS & Zinc-Plated" },
  { size: "M16", diameterMm: 16, pitchMm: "2.00 mm", spannerMm: 24, finishNote: "MS & Zinc-Plated" },
  { size: "M20", diameterMm: 20, pitchMm: "2.50 mm", spannerMm: 30, finishNote: "MS & Zinc-Plated" },
  { size: "M24", diameterMm: 24, pitchMm: "3.00 mm", spannerMm: 36, finishNote: "MS & Zinc-Plated" }
];

interface GradeSpec {
  id: "4.6" | "8.8" | "10.9";
  tensile: string;
}

const GRADE_SPECS: GradeSpec[] = [
  { id: "4.6", tensile: "400 MPa" },
  { id: "8.8", tensile: "800 MPa" },
  { id: "10.9", tensile: "1040 MPa" }
];

export default function FastenerSpecGauge({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];

  const [selectedSizeIdx, setSelectedSizeIdx] = useState(3); // M12 default
  const [selectedGrade, setSelectedGrade] = useState<"4.6" | "8.8" | "10.9">("8.8");

  const spec = METRIC_SPECS[selectedSizeIdx];
  const gradeObj = GRADE_SPECS.find((g) => g.id === selectedGrade) || GRADE_SPECS[1];

  const useDescription =
    selectedGrade === "4.6"
      ? t.refRow1Use
      : selectedGrade === "8.8"
      ? t.refRow2Use
      : t.refRow3Use;

  const scaleRatio = 0.48 + ((spec.diameterMm - 6) / 18) * 0.52;
  const hexR = Math.round(38 + scaleRatio * 42);
  const boreR = Math.round(17 + scaleRatio * 21);

  const hexPoints = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * 60 - 30) * (Math.PI / 180);
    return `${(110 + Math.cos(angle) * hexR).toFixed(1)},${(105 + Math.sin(angle) * hexR).toFixed(1)}`;
  }).join(" ");

  return (
    <div className="rounded-3xl bg-navy-950 text-white border border-slate-800 shadow-forge overflow-hidden">
      {/* Top Caliper Ruler Strip */}
      <div className="px-6 py-4 bg-navy-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Ruler className="w-5 h-5 text-accent-400 shrink-0" />
          <div>
            <h2 className="font-heading font-extrabold text-lg sm:text-xl text-white">
              {t.refTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">{t.refSubtitle}</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-accent-500/15 border border-accent-500/40 text-accent-400 text-xs font-extrabold">
          ISO 4014 · ISO 898-1
        </span>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Controls: Metric Size & Property Class */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5">
              1. {t.refSizesCol}
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {METRIC_SPECS.map((item, idx) => {
                const active = idx === selectedSizeIdx;
                return (
                  <button
                    key={item.size}
                    type="button"
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`min-h-[48px] rounded-xl font-heading font-extrabold text-sm sm:text-base transition-all border ${
                      active
                        ? "bg-accent-500 text-white border-accent-400 shadow-lg scale-[1.03]"
                        : "bg-navy-900 text-slate-200 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    {item.size}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5">
              2. {t.refClassCol}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {GRADE_SPECS.map((g) => {
                const active = g.id === selectedGrade;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGrade(g.id)}
                    className={`min-h-[54px] px-4 py-2.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                      active
                        ? "bg-white text-navy-950 border-white shadow-md"
                        : "bg-navy-900 text-slate-200 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    <div>
                      <span className="font-heading font-extrabold text-base block">
                        Class {g.id} {g.id !== "4.6" ? "(TVS)" : "(MS)"}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          active ? "text-steel-600" : "text-slate-400"
                        }`}
                      >
                        {g.tensile}
                      </span>
                    </div>
                    <span
                      className={`w-3 h-3 rounded-full ${
                        active ? "bg-accent-500" : "bg-slate-700"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Engineering Readout */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-navy-900/90 border border-slate-800">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Spanner (Across Flats)
              </span>
              <span className="font-heading font-extrabold text-xl text-amber-300 inline-flex items-center gap-1.5 mt-0.5">
                <Wrench className="w-4 h-4 text-accent-400" />
                {spec.spannerMm} mm
              </span>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Coarse Thread Pitch
              </span>
              <span className="font-heading font-extrabold text-xl text-white block mt-0.5">
                {spec.pitchMm}
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                {t.refTensileCol}
              </span>
              <span className="font-heading font-extrabold text-xl text-emerald-300 block mt-0.5">
                {gradeObj.tensile}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <p className="text-sm text-slate-300">
              <strong className="text-white">{t.refUseCol}:</strong> {useDescription}
            </p>

            <Link
              href={`/${lang}/products`}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-accent-500 hover:bg-accent-600 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              <span>{t.heroPrimaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Live Proportional Blueprint Caliper Diagram */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-[#040C18] border border-slate-800 p-5 flex flex-col items-center justify-center relative">
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2">
              CROSS-SECTION · {spec.size} × {spec.pitchMm}
            </span>

            <svg
              viewBox="0 0 220 210"
              className="w-full max-w-[250px] h-auto"
              role="img"
              aria-label={`${spec.size} Hex Head Cross Section`}
            >
              <line
                x1="110"
                y1="12"
                x2="110"
                y2="198"
                stroke="rgba(148,163,184,0.18)"
                strokeDasharray="4 4"
              />
              <line
                x1="18"
                y1="105"
                x2="202"
                y2="105"
                stroke="rgba(148,163,184,0.18)"
                strokeDasharray="4 4"
              />

              <line
                x1={110 - hexR * 0.866}
                y1="22"
                x2={110 + hexR * 0.866}
                y2="22"
                stroke="#F59E0B"
                strokeWidth="1.5"
              />
              <line
                x1={110 - hexR * 0.866}
                y1="16"
                x2={110 - hexR * 0.866}
                y2="32"
                stroke="#F59E0B"
                strokeWidth="1.5"
              />
              <line
                x1={110 + hexR * 0.866}
                y1="16"
                x2={110 + hexR * 0.866}
                y2="32"
                stroke="#F59E0B"
                strokeWidth="1.5"
              />
              <text x="110" y="15" textAnchor="middle" fill="#FCD34D" fontSize="11" fontWeight="700">
                s = {spec.spannerMm} mm
              </text>

              <polygon
                points={hexPoints}
                fill="#143159"
                stroke="#E86A17"
                strokeWidth="2.5"
                className="transition-all duration-300"
              />

              <circle
                cx="110"
                cy="105"
                r={Math.round(hexR * 0.84)}
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.4"
              />

              <circle cx="110" cy="105" r={boreR} fill="#071529" stroke="#38BDF8" strokeWidth="2.2" />
              <circle
                cx="110"
                cy="105"
                r={Math.max(8, boreR - 4)}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.2"
                strokeDasharray="5 3"
              />

              <text x="110" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
                {selectedGrade}
              </text>
            </svg>

            <div className="w-full mt-2 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
              <span>
                Ø Thread: <strong className="text-sky-300">{spec.diameterMm} mm</strong>
              </span>
              <span>
                Finishes: <strong className="text-white">{spec.finishNote}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
