"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from "recharts";
import { TopoPattern } from "@/components/TopoPattern";
import { tokens } from "@/lib/tokens";
import { dashboardData } from "@/lib/data";

function ChartCard({ title, children }) {
  return (
    <div className="rounded-xl p-5 bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
      <h3 className="text-sm font-semibold mb-4" style={{ color: tokens.colors.slateDark }}>{title}</h3>
      {children}
    </div>
  );
}

function HealthBar({ workflow, score, drift, status }) {
  const statusColor = status === "Healthy" ? "#10B981" : "#F59E0B";
  return (
    <div className="p-3 rounded-lg" style={{ background: tokens.colors.bg }}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium" style={{ color: tokens.colors.slateDark }}>{workflow}</span>
        <span className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ background: `${statusColor}20`, color: statusColor }}>{status}</span>
      </div>
      <div className="w-full h-2 rounded-full" style={{ background: "rgba(148,163,184,0.15)" }}>
        <div className="h-full rounded-full transition-all duration-500"
          style={{ width: `${score}%`, background: score >= 90 ? "#10B981" : score >= 80 ? "#FBBF24" : tokens.colors.coral }} />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs" style={{ color: tokens.colors.slateLight }}>Drift: {drift}</span>
        <span className="text-xs font-medium" style={{ color: tokens.colors.slate }}>{score}/100</span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [company, setCompany] = useState("relay");
  const data = dashboardData[company];

  const tooltipStyle = { border: "1px solid rgba(148,163,184,0.2)", borderRadius: 8, fontSize: 12 };

  return (
    <section className="relative">
      <TopoPattern opacity={0.02} />
      <div className="relative max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold font-serif" style={{ color: tokens.colors.slateDark }}>
              Ops OS Dashboard
            </h1>
            <p className="text-sm" style={{ color: tokens.colors.slate }}>
              Engagement data · Toggle between companies
            </p>
          </div>
          <div className="flex gap-2">
            {["relay", "arden"].map((c) => (
              <button key={c} onClick={() => setCompany(c)}
                className="px-4 py-2 rounded-lg text-sm transition-all"
                style={{
                  background: company === c ? tokens.colors.coral : "rgba(71,85,105,0.05)",
                  color: company === c ? "#fff" : tokens.colors.slate,
                  fontWeight: company === c ? 600 : 400,
                }}>
                {c === "relay" ? "Relay" : "Arden & Co."}
              </button>
            ))}
          </div>
        </div>

        <p className="text-lg font-semibold mb-6" style={{ color: tokens.colors.slateDark }}>
          {data.name}{" "}
          <span style={{ color: tokens.colors.slateLight, fontWeight: 400 }}>· {data.subtitle}</span>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <ChartCard title="State Ledger — Closure Funnel">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data.closure} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis type="number" tick={{ fontSize: 11, fill: tokens.colors.slateLight }} />
                <YAxis dataKey="stage" type="category" tick={{ fontSize: 11, fill: tokens.colors.slate }} width={65} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {data.closure.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Founder Interrupt Trend">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={data.interrupts}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: tokens.colors.slateLight }} />
                <YAxis tick={{ fontSize: 11, fill: tokens.colors.slateLight }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="before" fill="rgba(148,163,184,0.2)" stroke={tokens.colors.slateLight} strokeWidth={2} name="Before" />
                <Area type="monotone" dataKey="after" fill="rgba(74,4,4,0.12)" stroke={tokens.colors.coral} strokeWidth={2} name="After" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ChartCard title="Workflow Health">
            <div className="space-y-3">
              {data.health.map((h) => <HealthBar key={h.workflow} {...h} />)}
            </div>
          </ChartCard>

          <ChartCard title="Decision Latency (hours)">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data.latency}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="decision" tick={{ fontSize: 9, fill: tokens.colors.slateLight }} />
                <YAxis tick={{ fontSize: 11, fill: tokens.colors.slateLight }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="before" fill="rgba(148,163,184,0.4)" radius={[4, 4, 0, 0]} name="Before" />
                <Bar dataKey="after" fill={tokens.colors.coral} radius={[4, 4, 0, 0]} name="After" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <p className="text-xs text-center mt-6" style={{ color: tokens.colors.slateLight }}>
          Data from fictional case studies. Demonstrates dashboard visualizations delivered with each Ops OS Install.
        </p>
      </div>
    </section>
  );
}
