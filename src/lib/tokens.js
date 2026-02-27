// Brand tokens — single source of truth for all components
export const tokens = {
  colors: {
    slate: "#475569",
    slateLight: "#94A3B8",
    slateDark: "#1E293B",
    coral: "#4A0404",
    coralLight: "#D4B3B3",
    bg: "#FAFAF9",
    white: "#FFFFFF",
  },
  stageColors: {
    1: "#4A0404",
    2: "#6B1010",
    3: "#FBBF24",
    4: "#94A3B8",
    5: "#475569",
  },
};

export const vocabulary = [
  { term: "Terrain", def: "The operational surface decisions travel across", color: tokens.colors.coral,
    full: "Tool defaults, role definitions, handoff formats — the structural choices that shape everything built on top of them." },
  { term: "Grain", def: "What the environment makes easy or hard", color: "#6B1010",
    full: "The direction the system wants to move. When teams take shortcuts, they're following the grain — not ignoring the process." },
  { term: "Nexus", def: "Where dependencies concentrate", color: "#F59E0B",
    full: "A convergence point. The person, tool, or handoff that many things depend on weakly — but collectively is irreplaceable." },
  { term: "Signal", def: "Captured operational reality: trigger → action → outcome", color: tokens.colors.slate,
    full: "Not metrics (which aggregate), but episodes that preserve the full sequence of what happened and why." },
  { term: "State Ledger", def: "Tracks what's decided vs. still open", color: tokens.colors.slateLight,
    full: "Open → Decided → Shipped → Frozen. Forward by default — going backward requires a reopen rule with evidence." },
  { term: "Cascade", def: "How small decisions propagate into system patterns", color: tokens.colors.coral,
    full: "A tool choice in month 1 becomes behavior in month 3, culture in month 6, identity in month 12." },
  { term: "Drift", def: "When behavior diverges from design over time", color: "#6B1010",
    full: "Expected and natural. The question is whether you detect it in week 3 or month 9." },
  { term: "Control Plane", def: "Who decides what, under what conditions", color: tokens.colors.slate,
    full: "The governance layer. Authority, constraints, escalation thresholds. The human system on top of the terrain." },
];

export const tiers = [
  { name: "Surface", price: "$1,500", workflows: "2 workflows",
    desc: "Map the most urgent fires. Quick wins, immediate relief.", featured: false },
  { name: "Core", price: "$3,000", workflows: "3 workflows",
    desc: "Structural redesign of how work moves through your organization.", featured: true },
  { name: "Foundation", price: "$5,000", workflows: "5 workflows",
    desc: "Comprehensive rebuild of the operational terrain.", featured: false },
];
