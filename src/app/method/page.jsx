import { TopoPattern } from "@/components/TopoPattern";
import CascadeGraph from "@/components/CascadeGraph";
import { vocabulary, tokens } from "@/lib/tokens";

export const metadata = {
  title: "Method",
  description: "The Cascade Model — how small material decisions propagate into system-level patterns. The vocabulary and framework behind the Ops OS Install.",
};

export default function MethodPage() {
  return (
    <section className="relative overflow-hidden">
      <TopoPattern opacity={0.03} />
      <div className="relative max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-3 font-serif" style={{ color: tokens.colors.slateDark }}>
          The Cascade Model
        </h1>
        <p className="text-sm mb-8 max-w-2xl" style={{ color: tokens.colors.slate }}>
          Small material decisions propagate through five stages into system-level patterns.
          Most interventions happen at stage 4 (documentation). This method intervenes at
          stage 1 (terrain) and stage 3 (governance). Click any node to explore.
        </p>

        <div className="rounded-xl p-4 mb-12 bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
          <CascadeGraph />
        </div>

        <h2 className="text-2xl font-bold mb-6 font-serif" style={{ color: tokens.colors.slateDark }}>
          The Vocabulary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vocabulary.map((v) => (
            <div key={v.term} className="p-4 rounded-lg bg-white"
              style={{ borderLeft: `3px solid ${v.color}`, border: `1px solid rgba(148,163,184,0.08)` }}>
              <span className="text-base font-bold font-serif" style={{ color: v.color }}>
                {v.term}
              </span>
              <p className="text-sm mt-1.5 leading-relaxed" style={{ color: tokens.colors.slate }}>
                {v.full}
              </p>
            </div>
          ))}
        </div>

        {/* Five phases */}
        <h2 className="text-2xl font-bold mt-12 mb-6 font-serif" style={{ color: tokens.colors.slateDark }}>
          Five Delivery Phases
        </h2>
        <div className="space-y-4">
          {[
            { phase: "Signal Capture", desc: "Reality capture. As-is maps, signal records (trigger → action → outcome), failure mode identification, terrain mapping." },
            { phase: "Control Plane Design", desc: "Ownership layer. Decision rights, DRI identification, nexus analysis, escalation thresholds, reopen rules." },
            { phase: "System Build", desc: "SOP pack (1-page per workflow), interface contracts, exception handling, quality gates." },
            { phase: "Tooling + Cadence", desc: "Client workspace setup, state ledger installation, async ops review template." },
            { phase: "Enablement", desc: "Training Loom (15–20 min), maintenance rules, drift detection checklist." },
          ].map((p, i) => (
            <div key={p.phase} className="flex gap-4 items-start">
              <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                style={{ background: tokens.colors.coral }}>
                {i + 1}
              </span>
              <div>
                <span className="font-semibold text-sm" style={{ color: tokens.colors.slateDark }}>{p.phase}</span>
                <p className="text-sm mt-0.5" style={{ color: tokens.colors.slate }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
