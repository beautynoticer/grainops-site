import Link from "next/link";
import { TopoPattern, AnimatedTopoHighlight } from "@/components/TopoPattern";
import { vocabulary, tiers, tokens } from "@/lib/tokens";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <TopoPattern opacity={0.05} />
        <AnimatedTopoHighlight />
        <div className="relative max-w-4xl mx-auto px-6 py-28 sm:py-36 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight font-serif"
            style={{ color: tokens.colors.slateDark }}>
            Operations break in patterns.
          </h1>
          <p className="text-lg sm:text-xl mb-8" style={{ color: tokens.colors.slate }}>
            I name the pattern, then redesign the surface it runs on.
          </p>
          <div className="flex gap-3 justify-center mb-16 flex-wrap">
            <Link href="/method"
              className="px-6 py-3 rounded-lg text-sm font-medium transition-all hover:shadow-lg"
              style={{ background: tokens.colors.coral, color: "#fff" }}>
              See the method
            </Link>
            <Link href="/cases"
              className="px-6 py-3 rounded-lg text-sm font-medium transition-all"
              style={{
                background: "rgba(71,85,105,0.06)",
                color: tokens.colors.slate,
                border: "1px solid rgba(148,163,184,0.25)",
              }}>
              View case studies
            </Link>
          </div>

          {/* Vocabulary preview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {vocabulary.slice(0, 4).map((v) => (
              <div key={v.term} className="p-3 rounded-lg text-left bg-white"
                style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
                <span className="text-sm font-semibold" style={{ color: tokens.colors.coral }}>
                  {v.term}
                </span>
                <p className="text-xs mt-1" style={{ color: tokens.colors.slate }}>
                  {v.def}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-center mb-8 font-serif"
          style={{ color: tokens.colors.slateDark }}>
          Three depths. One method.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {tiers.map((t) => (
            <div key={t.name} className="p-5 rounded-xl bg-white"
              style={{
                border: t.featured
                  ? `2px solid ${tokens.colors.coral}`
                  : "1px solid rgba(148,163,184,0.12)",
                boxShadow: t.featured ? `0 4px 20px rgba(74,4,4,0.15)` : "none",
              }}>
              {t.featured && (
                <span className="text-xs font-medium px-2 py-0.5 rounded-full mb-2 inline-block"
                  style={{ background: "rgba(74,4,4,0.08)", color: tokens.colors.coral }}>
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-bold" style={{ color: tokens.colors.slateDark }}>
                {t.name}
              </h3>
              <p className="text-3xl font-bold my-2 font-serif" style={{ color: tokens.colors.coral }}>
                {t.price}
              </p>
              <p className="text-sm font-medium mb-2" style={{ color: tokens.colors.slate }}>
                {t.workflows}
              </p>
              <p className="text-xs" style={{ color: tokens.colors.slateLight }}>
                {t.desc}
              </p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm mt-6" style={{ color: tokens.colors.slateLight }}>
          10 modular deliverables · 30 days post-install support · Async or sync · Notion or Airtable
        </p>
      </section>
    </>
  );
}
