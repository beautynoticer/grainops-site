"use client";

import { useState } from "react";
import { TopoPattern } from "@/components/TopoPattern";
import { tokens } from "@/lib/tokens";
import { caseStudies } from "@/lib/data";

function MetricRow({ label, before, after, delta }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span style={{ color: tokens.colors.slate }}>{label}</span>
        <span className="font-bold" style={{ color: tokens.colors.coral }}>{delta}</span>
      </div>
      <div className="flex gap-2 items-center">
        <span className="text-xs px-2 py-0.5 rounded"
          style={{ background: "rgba(71,85,105,0.05)", color: tokens.colors.slateLight }}>{before}</span>
        <span style={{ color: tokens.colors.slateLight }}>→</span>
        <span className="text-xs px-2 py-0.5 rounded font-medium"
          style={{ background: "rgba(74,4,4,0.06)", color: tokens.colors.coral }}>{after}</span>
      </div>
    </div>
  );
}

function CaseCard({ study, onClick }) {
  return (
    <div className="rounded-xl p-6 cursor-pointer transition-all hover:shadow-lg bg-white"
      style={{ border: "1px solid rgba(148,163,184,0.12)" }}
      onClick={onClick}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-xl font-bold font-serif" style={{ color: tokens.colors.slateDark }}>{study.name}</h3>
          <p className="text-sm" style={{ color: tokens.colors.slate }}>{study.subtitle} · {study.size}</p>
        </div>
        <span className="text-xs px-2 py-1 rounded-full font-medium"
          style={{ background: "rgba(74,4,4,0.08)", color: tokens.colors.coral }}>{study.tier} Install</span>
      </div>
      <div className="space-y-3 mt-4">
        {study.summary.slice(0, 3).map((m) => (
          <MetricRow key={m.label} {...m} />
        ))}
      </div>
      <p className="text-xs mt-4 text-center" style={{ color: tokens.colors.slateLight }}>Click to expand →</p>
    </div>
  );
}

function CaseDetail({ slug }) {
  const study = caseStudies[slug];
  const [slider, setSlider] = useState(50);

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold font-serif" style={{ color: tokens.colors.slateDark }}>{study.name}</h2>
        <p className="text-sm" style={{ color: tokens.colors.slate }}>{study.subtitle} · {study.size} · {study.revenue}</p>
        <div className="mt-3 p-3 rounded-lg" style={{ background: "rgba(74,4,4,0.04)", border: "1px solid rgba(74,4,4,0.12)" }}>
          <p className="text-sm"><strong style={{ color: tokens.colors.coral }}>Their diagnosis:</strong> <span style={{ color: tokens.colors.slate }}>"{study.selfDiagnosis}"</span></p>
          <p className="text-sm mt-1"><strong style={{ color: tokens.colors.slateDark }}>Our read:</strong> <span style={{ color: tokens.colors.slate }}>{study.ourRead}</span></p>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        {study.summary.map((m) => (
          <div key={m.label} className="p-3 rounded-lg bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
            <p className="text-xs mb-1" style={{ color: tokens.colors.slateLight }}>{m.label}</p>
            <p className="text-lg font-bold" style={{ color: tokens.colors.coral }}>{m.delta}</p>
            <p className="text-xs" style={{ color: tokens.colors.slate }}>{m.before} → {m.after}</p>
          </div>
        ))}
      </div>

      {/* Before/After Slider */}
      <div className="rounded-xl p-6 mb-6 bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
        <h3 className="text-lg font-bold mb-4 font-serif" style={{ color: tokens.colors.slateDark }}>
          Workflow: Before → After
        </h3>
        <div className="mb-2 flex justify-between text-xs" style={{ color: tokens.colors.slate }}>
          <span>Before (drag slider)</span><span>After</span>
        </div>
        <input type="range" min={0} max={100} value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          className="w-full mb-4" />
        <div className="relative h-48 rounded-lg overflow-hidden" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
          <div className="absolute inset-0 p-4" style={{ background: "rgba(71,85,105,0.03)" }}>
            <p className="text-xs font-bold mb-2" style={{ color: tokens.colors.slate }}>BEFORE</p>
            <div className="text-xs space-y-1" style={{ color: tokens.colors.slate }}>
              {study.beforeFlow.map((line, i) => (
                <p key={i} style={{ color: line.startsWith("↓") ? tokens.colors.coral : tokens.colors.slate }}>{line}</p>
              ))}
            </div>
          </div>
          <div className="absolute inset-0 p-4 bg-white" style={{ clipPath: `inset(0 0 0 ${slider}%)` }}>
            <p className="text-xs font-bold mb-2" style={{ color: tokens.colors.coral }}>AFTER</p>
            <div className="text-xs space-y-1" style={{ color: tokens.colors.slate }}>
              {study.afterFlow.map((line, i) => (
                <p key={i} style={{ color: line.startsWith("→") ? tokens.colors.coral : tokens.colors.slate }}>{line}</p>
              ))}
            </div>
          </div>
          <div className="absolute inset-y-0 w-0.5" style={{ left: `${slider}%`, background: tokens.colors.coral }} />
        </div>
      </div>

      {/* Decision Rights */}
      <div className="rounded-xl p-6 mb-6 bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
        <h3 className="text-lg font-bold mb-4 font-serif" style={{ color: tokens.colors.slateDark }}>Decision Rights Matrix (Sample)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ background: tokens.colors.slate, color: "#fff" }}>
                <th className="p-2 text-left rounded-tl-md">Decision</th>
                <th className="p-2 text-left">DRI</th>
                <th className="p-2 text-left">Threshold</th>
                <th className="p-2 text-left rounded-tr-md">Escalation</th>
              </tr>
            </thead>
            <tbody>
              {study.decisionRights.map((row, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? tokens.colors.bg : "#fff" }}>
                  {row.map((cell, j) => (
                    <td key={j} className="p-2" style={{ color: tokens.colors.slate }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cascade Analysis */}
      <div className="rounded-xl p-6 mb-6 bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
        <h3 className="text-lg font-bold mb-4 font-serif" style={{ color: tokens.colors.slateDark }}>Cascade Analysis</h3>
        <div className="space-y-3">
          {study.cascade.map((s) => (
            <div key={s.stage} className="flex gap-3 items-start">
              <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: tokens.stageColors[s.stage] }}>{s.stage}</span>
              <div>
                <span className="text-sm font-semibold" style={{ color: tokens.colors.slateDark }}>{s.label}</span>
                <p className="text-xs" style={{ color: tokens.colors.slate }}>{s.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quotes */}
      <div className="rounded-xl p-6 bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
        <h3 className="text-lg font-bold mb-4 font-serif" style={{ color: tokens.colors.slateDark }}>In Their Words</h3>
        <div className="space-y-3">
          {study.quotes.map((q, i) => (
            <div key={i} className="p-3 rounded-lg" style={{ background: tokens.colors.bg }}>
              <p className="text-sm italic" style={{ color: tokens.colors.slate }}>"{q.text}"</p>
              <p className="text-xs mt-1 font-medium" style={{ color: tokens.colors.coral }}>— {q.person}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CasesPage() {
  const [expandedCase, setExpandedCase] = useState(null);

  return (
    <section className="relative">
      <TopoPattern opacity={0.02} />
      <div className="relative max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-2 font-serif" style={{ color: tokens.colors.slateDark }}>
          Case Studies
        </h1>
        <p className="text-sm mb-1" style={{ color: tokens.colors.slate }}>
          Same method. Different terrain. Different outcomes.
        </p>
        <p className="text-xs mb-8 px-2 py-1 inline-block rounded"
          style={{ background: "rgba(74,4,4,0.06)", color: tokens.colors.coral }}>
          These are fictional demonstrations of the Ops OS method.
        </p>

        {!expandedCase ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <CaseCard study={caseStudies.relay} onClick={() => setExpandedCase("relay")} />
            <CaseCard study={caseStudies.arden} onClick={() => setExpandedCase("arden")} />
          </div>
        ) : (
          <div>
            <button onClick={() => setExpandedCase(null)}
              className="text-sm mb-6 flex items-center gap-1" style={{ color: tokens.colors.coral }}>
              ← Back to overview
            </button>
            <CaseDetail slug={expandedCase} />
          </div>
        )}
      </div>
    </section>
  );
}
