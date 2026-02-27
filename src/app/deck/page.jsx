"use client";

import { useState, useEffect } from "react";
import { tokens, tiers } from "@/lib/tokens";
import { pitchSlides } from "@/lib/data";

export default function DeckPage() {
  const [current, setCurrent] = useState(0);
  const slide = pitchSlides[current];

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") setCurrent((p) => Math.min(p + 1, pitchSlides.length - 1));
      if (e.key === "ArrowLeft") setCurrent((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Touch swipe support
  useEffect(() => {
    let startX = 0;
    const handleTouchStart = (e) => { startX = e.touches[0].clientX; };
    const handleTouchEnd = (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (diff > 60) setCurrent((p) => Math.min(p + 1, pitchSlides.length - 1));
      if (diff < -60) setCurrent((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <section style={{ background: tokens.colors.slateDark, minHeight: "calc(100vh - 56px)" }}>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="rounded-2xl overflow-hidden shadow-2xl bg-white" style={{ minHeight: 420 }}>
          <div className="p-10 sm:p-14 flex flex-col justify-center" style={{ minHeight: 420 }}>
            {slide.type === "hero" ? (
              <div className="text-center">
                <h1 className="text-3xl sm:text-4xl font-bold mb-4 font-serif" style={{ color: tokens.colors.slateDark }}>
                  {slide.title}
                </h1>
                <p className="text-lg" style={{ color: tokens.colors.slate }}>{slide.sub}</p>
              </div>
            ) : slide.type === "cta" ? (
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-6 font-serif" style={{ color: tokens.colors.coral }}>
                  {slide.title}
                </h2>
                <p className="text-base mb-6" style={{ color: tokens.colors.slate }}>{slide.content}</p>
                <p className="text-sm" style={{ color: tokens.colors.slateLight }}>
                  casey@grainops.co · Book a call · Fill the intake form
                </p>
              </div>
            ) : slide.type === "pricing" ? (
              <div>
                <h2 className="text-2xl font-bold mb-6 font-serif" style={{ color: tokens.colors.slateDark }}>
                  {slide.title}
                </h2>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {tiers.map((t) => (
                    <div key={t.name} className="text-center p-4 rounded-lg"
                      style={{ border: t.featured ? `2px solid ${tokens.colors.coral}` : "1px solid rgba(148,163,184,0.15)" }}>
                      <p className="font-bold" style={{ color: tokens.colors.slateDark }}>{t.name}</p>
                      <p className="text-2xl font-bold my-1 font-serif" style={{ color: tokens.colors.coral }}>{t.price}</p>
                      <p className="text-xs" style={{ color: tokens.colors.slateLight }}>{t.workflows}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-center" style={{ color: tokens.colors.slate }}>
                  10 modular deliverables · 30 days post-install support · Async or sync
                </p>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold mb-4 font-serif" style={{ color: tokens.colors.slateDark }}>
                  {slide.title}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: tokens.colors.slate }}>
                  {slide.content}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button onClick={() => setCurrent((p) => Math.max(0, p - 1))}
            className="px-4 py-2 rounded-lg text-sm transition-all"
            style={{ color: current === 0 ? "rgba(148,163,184,0.4)" : "#fff" }}
            disabled={current === 0}>
            ← Previous
          </button>
          <div className="flex gap-1.5">
            {pitchSlides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className="w-2 h-2 rounded-full transition-all"
                style={{ background: i === current ? tokens.colors.coral : "rgba(148,163,184,0.4)" }} />
            ))}
          </div>
          <button onClick={() => setCurrent((p) => Math.min(pitchSlides.length - 1, p + 1))}
            className="px-4 py-2 rounded-lg text-sm transition-all"
            style={{ color: current === pitchSlides.length - 1 ? "rgba(148,163,184,0.4)" : "#fff" }}
            disabled={current === pitchSlides.length - 1}>
            Next →
          </button>
        </div>
        <p className="text-center text-xs mt-2" style={{ color: "rgba(148,163,184,0.6)" }}>
          Use arrow keys or swipe to navigate · {current + 1} / {pitchSlides.length}
        </p>
      </div>
    </section>
  );
}
