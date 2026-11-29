"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, RotateCcw } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { isWelcomeCompleted, onWelcomeCompleted } from "@/lib/welcomeState";

const TOTAL_FRAMES = 78;
const FPS = 24;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Module-level memory cache so returning to Index via navbar is 0ms instant
const GLOBAL_FRAME_CACHE: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
let HAS_PLAYED_ONCE = false;

function frameUrl(index1Based: number): string {
  return `${BASE_PATH}/frames/f_${String(index1Based).padStart(3, "0")}.webp`;
}

export default function HeroPortraitStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ringLayerRef = useRef<HTMLDivElement | null>(null);
  const titleLayerRef = useRef<HTMLDivElement | null>(null);
  const portraitLayerRef = useRef<HTMLDivElement | null>(null);
  const animRef = useRef<number>(0);

  const [loadPct, setLoadPct] = useState(() => (HAS_PLAYED_ONCE ? 100 : 0));
  const [phase, setPhase] = useState<"loading" | "lifting" | "revealed">(() =>
    HAS_PLAYED_ONCE ? "revealed" : "loading"
  );

  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    const img = GLOBAL_FRAME_CACHE[frameIdx];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }, []);

  const playIntro = useCallback(
    (skipHold = false) => {
      cancelAnimationFrame(animRef.current);
      drawFrame(0);

      const delay = skipHold ? 80 : 320;
      const holdTimer = setTimeout(() => {
        setPhase("lifting");
        let startTs: number | null = null;

        const step = (now: number) => {
          if (startTs === null) startTs = now;
          const elapsedSec = (now - startTs) / 1000;
          const idx = Math.min(TOTAL_FRAMES - 1, Math.floor(elapsedSec * FPS));

          // Draw latest available cached frame up to idx so animation never stalls
          for (let k = idx; k >= 0; k--) {
            if (GLOBAL_FRAME_CACHE[k]) {
              drawFrame(k);
              break;
            }
          }

          if (idx >= 15) {
            setPhase((prev) => (prev === "revealed" ? prev : "revealed"));
          }

          if (idx < TOTAL_FRAMES - 1) {
            animRef.current = requestAnimationFrame(step);
          } else {
            HAS_PLAYED_ONCE = true;
            setPhase("revealed");
          }
        };

        animRef.current = requestAnimationFrame(step);
      }, delay);

      return () => clearTimeout(holdTimer);
    },
    [drawFrame]
  );

  // Concurrency-capped loader (max 4 simultaneous fetches -> never blocks navbar clicks!)
  useEffect(() => {
    if (HAS_PLAYED_ONCE && GLOBAL_FRAME_CACHE[TOTAL_FRAMES - 1]) {
      drawFrame(TOTAL_FRAMES - 1);
      setPhase("revealed");
      setLoadPct(100);
      return;
    }

    let cancelled = false;
    const activeImgs: HTMLImageElement[] = [];
    let nextIdx = 0;
    let completed = 0;
    let startedPlayback = false;

    const loadSingle = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        if (GLOBAL_FRAME_CACHE[idx]) {
          if (idx === 0) drawFrame(0);
          completed++;
          resolve();
          return;
        }

        const img = new window.Image();
        img.decoding = "async";
        activeImgs.push(img);

        const finish = () => {
          if (!cancelled && img.naturalWidth > 0) {
            GLOBAL_FRAME_CACHE[idx] = img;
            if (idx === 0) drawFrame(0);
          }
          completed++;
          if (!cancelled) {
            const pct = Math.min(100, Math.round((completed / 28) * 100));
            setLoadPct(pct);
            // Start smooth playback once BOTH welcome curtain has parted AND 24+ frames are buffered
            if (!startedPlayback && completed >= 24 && isWelcomeCompleted()) {
              startedPlayback = true;
              playIntro(false);
            }
          }
          resolve();
        };

        img.onload = finish;
        img.onerror = finish;
        img.src = frameUrl(idx + 1);
      });

    const worker = async () => {
      while (!cancelled && nextIdx < TOTAL_FRAMES) {
        const current = nextIdx++;
        await loadSingle(current);
      }
    };

    // Load Frame 0 first for instant looking-down portrait, then 4 non-blocking workers
    loadSingle(0).then(() => {
      nextIdx = Math.max(nextIdx, 1);
      for (let w = 0; w < 4; w++) {
        worker();
      }
    });

    // Also trigger playback the moment WelcomeCurtain parts open if frames already finished loading underneath!
    const unsubWelcome = onWelcomeCompleted(() => {
      if (!cancelled && !startedPlayback && completed >= 16) {
        startedPlayback = true;
        playIntro(true);
      }
    });

    return () => {
      unsubWelcome();
      cancelled = true;
      cancelAnimationFrame(animRef.current);
      // Immediately release any in-flight image fetches so route navigation gets 100% bandwidth
      for (const img of activeImgs) {
        if (!img.complete) {
          img.onload = null;
          img.onerror = null;
          img.src = "";
        }
      }
    };
  }, [drawFrame, playIntro]);

  // Zero-rerender GPU parallax via direct DOM refs
  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const updateParallax = () => {
      raf = requestAnimationFrame(updateParallax);
      curX += (targetX - curX) * 0.09;
      curY += (targetY - curY) * 0.09;

      if (ringLayerRef.current) {
        ringLayerRef.current.style.transform = `perspective(1300px) rotateX(${(
          66 +
          curY * 6
        ).toFixed(2)}deg) rotateY(${(curX * 9).toFixed(2)}deg) translate3d(${(
          curX * -32
        ).toFixed(1)}px, ${(curY * -16).toFixed(1)}px, -90px)`;
      }
      if (titleLayerRef.current) {
        titleLayerRef.current.style.transform = `translate3d(${(curX * -24).toFixed(1)}px, ${(
          curY * -12
        ).toFixed(1)}px, 0)`;
      }
      if (portraitLayerRef.current) {
        portraitLayerRef.current.style.transform = `translate3d(${(curX * 16).toFixed(1)}px, ${(
          curY * 8
        ).toFixed(1)}px, 0)`;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(updateParallax);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const isRevealed = phase === "revealed";

  return (
    <section className="relative h-screen min-h-[720px] max-h-[1120px] w-full overflow-hidden bg-[#07090E] text-white select-none flex flex-col justify-between">
      {/* Studio Volumetric Backlight & 3D Orbital Rings */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          isRevealed ? "opacity-100" : "opacity-40"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(232, 106, 23, 0.22) 0%, rgba(30, 64, 122, 0.16) 34%, rgba(7, 9, 14, 0.98) 70%)"
        }}
      />

      <div
        ref={ringLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <div className="w-[860px] h-[860px] xl:w-[1080px] xl:h-[1080px] rounded-full border border-white/[0.07] flex items-center justify-center animate-[spin_60s_linear_infinite]">
          <div className="w-[620px] h-[620px] xl:w-[780px] xl:h-[780px] rounded-full border border-dashed border-accent-500/30" />
        </div>
      </div>

      {/* Behind-Portrait Giant Luminous Display Name */}
      <div
        ref={titleLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[18%] xl:top-[17%] z-10 flex flex-col items-center text-center px-8 will-change-transform"
      >
        <div
          className={`mb-5 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.06] text-[11px] font-extrabold uppercase tracking-[0.28em] text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
            AUTHORISED TVS STOCKIST · EST. {BUSINESS_INFO.establishedYear}
          </span>
        </div>

        <div className="overflow-hidden py-2">
          <p
            className={`font-heading font-extrabold uppercase tracking-[-0.04em] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent text-[7.6vw] 2xl:text-[128px] leading-[0.9] transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isRevealed
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-[115%] scale-95"
            }`}
          >
            DURGAMALLESWARA
          </p>
        </div>

        <div className="overflow-hidden py-1">
          <p
            className={`font-heading font-extrabold uppercase tracking-[0.32em] text-accent-400 text-[1.8vw] 2xl:text-[26px] leading-[1.2] transition-all duration-[1200ms] delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[125%]"
            }`}
          >
            ENTERPRISES · VIJAYAWADA
          </p>
        </div>
      </div>

      {/* Foreground Neural-Cutout Portrait Canvas */}
      <div
        ref={portraitLayerRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center items-end h-[84vh] max-h-[890px] will-change-transform"
      >
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          className="h-full w-auto max-w-none aspect-[16/9] object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-25 bg-gradient-to-t from-[#07090E] via-[#07090E]/55 to-transparent"
      />

      <div className="relative z-30 h-24" />

      {/* Bottom Portfolio Stage Bar */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-12 pb-10 flex items-end justify-between gap-8">
        {phase === "loading" ? (
          <>
            <div className="space-y-1 font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500">
              <p>PORTFOLIO EDITION — {BUSINESS_INFO.establishedYear} / 2026</p>
              <p className="text-slate-400">16.5062° N · 80.6480° E · {BUSINESS_INFO.city}</p>
            </div>

            <div className="flex items-end gap-5">
              <div className="w-44 h-[1px] bg-white/15 mb-3 overflow-hidden">
                <div
                  style={{ width: `${loadPct}%` }}
                  className="h-full bg-accent-500 transition-all duration-150"
                />
              </div>
              <span className="font-heading font-extrabold text-5xl leading-none tracking-tighter text-white/90 tabular-nums">
                {String(loadPct).padStart(2, "0")}
              </span>
            </div>
          </>
        ) : (
          <>
            <div
              className={`max-w-sm transition-all duration-700 ${
                isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <h1 className="font-heading font-extrabold text-xl xl:text-2xl/[1.32] text-white tracking-tight">
                {BUSINESS_INFO.tagline}
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Precision industrial fasteners · Since {BUSINESS_INFO.establishedYear}
              </p>
            </div>

            <div
              className={`flex items-center gap-3 transition-all duration-700 delay-100 ${
                isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <button
                type="button"
                onClick={() => playIntro(true)}
                className="h-11 px-5 rounded-full bg-white/[0.08] hover:bg-white hover:text-neutral-950 text-slate-200 border border-white/15 text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-colors duration-150"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay</span>
              </button>

              <a
                href="#sculpture-stage"
                className="h-11 px-6 rounded-full bg-accent-500 hover:bg-accent-400 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-colors duration-150 shadow-lg shadow-accent-500/25"
              >
                <span>Explore 3D</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
