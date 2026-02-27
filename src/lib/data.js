import { tokens } from "./tokens";

const { coral, slateLight, slate } = tokens.colors;

// ====== CASE STUDY DATA ======
export const caseStudies = {
  relay: {
    name: "Relay",
    subtitle: "B2B Cleaning Marketplace",
    size: "42 people",
    tier: "Core",
    revenue: "~$4M ARR",
    founder: "Jordan Torres, CEO",
    founderProblem: "Still routes 60%+ of operational decisions daily.",
    selfDiagnosis: "We need better SOPs and maybe a project manager.",
    ourRead: "Three symptoms, one cascade. The terrain underneath Relay's operations was still built for a 12-person team. The company tripled; the operational surface didn't.",
    summary: [
      { label: "Onboarding time", before: "14 days", after: "4.8 days", delta: "−66%" },
      { label: "Founder escalations/wk", before: "12+", after: "3", delta: "−75%" },
      { label: "Quality complaints", before: "↑23% MoM", after: "↓8%", delta: "Reversed" },
      { label: "Onboarding churn (30-day)", before: "18%", after: "4%", delta: "−78%" },
      { label: "Incident notification", before: "3+ hours", after: "35 min", delta: "−81%" },
      { label: "Decisions requiring founder", before: "~60%", after: "~15%", delta: "−75%" },
    ],
    workflows: ["Client Onboarding", "Quality Assurance", "Escalation Management"],
    beforeFlow: [
      "Sales closes → email → Ops coordinator → Slack DM → Crew lead",
      "↓ asks Jordan for approval (no threshold defined)",
      "Client success → personal email → Client",
      "↓ no shared definition of \"done\"",
      "Quality check = informal text message",
    ],
    afterFlow: [
      "Contract → shared inbox → Asana template auto-created",
      "→ Ops coordinator assigns via capacity dashboard",
      "Client success sends template welcome (shared inbox, SLA included)",
      "→ Structured quality form (mobile, 4hr SLA)",
      "Definition of done: 5 steps, all tracked. ≤5 days.",
    ],
    decisionRights: [
      ["Crew assignment", "Ops coordinator", "Enterprise >$10K: mgr approval", "Capacity <80%"],
      ["Quality resolution", "Ops coordinator", "<$500: decide alone", "3rd repeat → founder"],
      ["Client escalation", "CS lead", "Acknowledge <2hrs", "Churn threat → founder"],
    ],
    cascade: [
      { stage: 1, label: "Terrain", event: "Slack chosen as primary tool. Asana template buried. No shared inbox." },
      { stage: 2, label: "Adaptation", event: "Team used DMs for crew assignments. Personal email for client comms." },
      { stage: 3, label: "Social Pattern", event: "'Check with Jordan' became default for any uncertainty." },
      { stage: 4, label: "Memory", event: "14-day onboarding accepted as normal. Process docs ignored." },
      { stage: 5, label: "Identity", event: "'We're a hands-on company' — structural problem narrated as value." },
    ],
    quotes: [
      { person: "Ops Coordinator", text: "The first time I could make assignments without checking with someone." },
      { person: "Client Success Lead", text: "I stopped guessing what 'onboarding complete' meant." },
      { person: "Jordan (Founder)", text: "The first week I didn't touch an escalation was disorienting. By week three, it was freeing." },
    ],
  },
  arden: {
    name: "Arden & Co.",
    subtitle: "Industrial Design Studio",
    size: "13 people",
    tier: "Surface",
    revenue: "~$1.2M annually",
    founder: "Noa Arden, Lead Designer",
    founderProblem: "Involved in every project review, vendor decision, and client presentation. No day off in 14 months.",
    selfDiagnosis: "I need to hire an ops person.",
    ourRead: "Noa isn't overworked because the team is too small. She's a nexus — the only person connecting relationships, technical judgment, AND business context. The system routes everything through her because it was never designed to route it anywhere else.",
    summary: [
      { label: "Kickoff time", before: "8 days", after: "2.5 days", delta: "−69%" },
      { label: "Design-engineering rework", before: "34%", after: "8%", delta: "−76%" },
      { label: "Vendor quote turnaround", before: "5-8 days", after: "2-3 days", delta: "−58%" },
      { label: "Proposal response (<$80K)", before: "11 days", after: "2.5 days", delta: "−77%" },
      { label: "Founder ops hours/wk", before: "25+", after: "8", delta: "−68%" },
      { label: "Near-miss IP incidents", before: "2 per quarter", after: "0", delta: "−100%" },
    ],
    workflows: ["Project Kickoff & Scoping", "Vendor/Contractor Coordination"],
    beforeFlow: [
      "BD closes deal → email forward → Noa reads when available",
      "↓ verbal context transfer (lossy)",
      "Project coordinator → improvised kickoff",
      "↓ designers + engineers work in parallel, no interface",
      "3-week misalignment → rework cycle",
    ],
    afterFlow: [
      "BD completes Project Brief Template → shared drive",
      "→ Coordinator assigns team via skills matrix",
      "Kickoff with Agenda Template (engineer required)",
      "→ Kickoff Card with constraints + milestone date",
      "Client confirmation within 24hrs. ≤2.5 days total.",
    ],
    decisionRights: [
      ["Team assignment", "Project coordinator", "<$100K: coordinator decides", "Team conflict → Noa"],
      ["Vendor selection", "Sr. designer", "Use preferred vendor list", "New capability → Noa"],
      ["Proposal pricing", "BD lead", "<$80K: use pricing calculator", ">$150K → Noa"],
    ],
    cascade: [
      { stage: 1, label: "Terrain", event: "Studio built around Noa doing everything. Tools and channels: Noa-exclusive." },
      { stage: 2, label: "Adaptation", event: "Team routes through Noa because the system has no other path." },
      { stage: 3, label: "Social Pattern", event: "'Check with Noa' learned by new hires in week 1." },
      { stage: 4, label: "Memory", event: "Vendor knowledge in Noa's head. Pricing logic undocumented." },
      { stage: 5, label: "Identity", event: "'We're a founder-led studio' — bottleneck narrated as competitive advantage." },
    ],
    quotes: [
      { person: "Project Coordinator", text: "The kickoff template changed everything. I used to guess what Noa would want discussed." },
      { person: "BD Lead", text: "I closed a $65K project in 3 days. That would have taken 3 weeks before." },
      { person: "Noa (Founder)", text: "The first Saturday I didn't check Slack was strange. But Monday, nothing had broken." },
    ],
  },
};

// ====== DASHBOARD DATA ======
export const dashboardData = {
  relay: {
    name: "Relay",
    subtitle: "B2B Cleaning Marketplace · 42 people",
    closure: [
      { stage: "Open", count: 8, fill: coral },
      { stage: "Decided", count: 15, fill: "#6B1010" },
      { stage: "Shipped", count: 27, fill: slateLight },
      { stage: "Frozen", count: 47, fill: slate },
    ],
    interrupts: [
      { week: "W1", before: 12, after: 12 }, { week: "W2", before: 14, after: 9 },
      { week: "W3", before: 11, after: 6 }, { week: "W4", before: 13, after: 4 },
      { week: "W5", before: 12, after: 3 }, { week: "W6", before: 15, after: 3 },
      { week: "W7", before: 11, after: 2 }, { week: "W8", before: 14, after: 3 },
    ],
    health: [
      { workflow: "Client Onboarding", score: 92, drift: "Low", status: "Healthy" },
      { workflow: "Quality Assurance", score: 84, drift: "Medium", status: "Watch" },
      { workflow: "Escalation Mgmt", score: 96, drift: "Low", status: "Healthy" },
    ],
    latency: [
      { decision: "Crew Assignment", before: 96, after: 8 },
      { decision: "Quality Resolution", before: 48, after: 12 },
      { decision: "Escalation Response", before: 24, after: 2 },
      { decision: "Onboarding Sign-off", before: 72, after: 4 },
    ],
  },
  arden: {
    name: "Arden & Co.",
    subtitle: "Industrial Design Studio · 13 people",
    closure: [
      { stage: "Open", count: 4, fill: coral },
      { stage: "Decided", count: 8, fill: "#6B1010" },
      { stage: "Shipped", count: 12, fill: slateLight },
      { stage: "Frozen", count: 23, fill: slate },
    ],
    interrupts: [
      { week: "W1", before: 25, after: 25 }, { week: "W2", before: 22, after: 18 },
      { week: "W3", before: 28, after: 12 }, { week: "W4", before: 24, after: 9 },
      { week: "W5", before: 26, after: 8 }, { week: "W6", before: 23, after: 7 },
      { week: "W7", before: 25, after: 8 }, { week: "W8", before: 27, after: 8 },
    ],
    health: [
      { workflow: "Project Kickoff", score: 94, drift: "Low", status: "Healthy" },
      { workflow: "Vendor Coordination", score: 88, drift: "Low", status: "Healthy" },
    ],
    latency: [
      { decision: "Team Assignment", before: 192, after: 12 },
      { decision: "Vendor Selection", before: 144, after: 24 },
      { decision: "Proposal Pricing", before: 264, after: 48 },
      { decision: "Design Sign-off", before: 72, after: 24 },
    ],
  },
};

// ====== PITCH DECK SLIDES ======
export const pitchSlides = [
  { title: "Operations break in patterns.", sub: "I name the pattern, then redesign the surface it runs on.", type: "hero" },
  { title: "The Problem", content: "Your team isn't ignoring the process. The environment — tool defaults, role boundaries, handoff formats — makes the wrong behavior easier than the right one. Documentation doesn't fix this. Redesigning the operational terrain does.", type: "text" },
  { title: "The Cascade", content: "Small decisions propagate. A messaging tool choice → invisible decisions → oral culture → impossible onboarding → 'culture problem.' Most consultants intervene at step 4. We intervene at step 1.", type: "text" },
  { title: "Relay: Before", content: "42-person B2B marketplace. 14-day onboarding. 12+ founder escalations/week. Quality complaints rising 23% MoM. Three workflows, one cascade, zero documented decision rights.", type: "metric" },
  { title: "Relay: After", content: "4.8-day onboarding (−66%). 3 founder escalations/week (−75%). Quality complaints reversed. 47 decisions frozen in state ledger. Zero unstructured reopens in 90 days.", type: "metric" },
  { title: "Arden & Co.: Before", content: "13-person design studio. Founder involved in every project. Vendor quotes: 6 days. Lost $140K opportunity to slow proposals. Founder hadn't taken a day off in 14 months.", type: "metric" },
  { title: "Arden & Co.: After", content: "Kickoff time: 2.5 days (−69%). Vendor quotes: 2 days (−58%). Proposals under $80K: 2.5 days (−77%). Founder's operational hours: 8/week (−68%). First weekend off in over a year.", type: "metric" },
  { title: "The Method", content: "Map the terrain. Read the grain. Find the nexus. Capture signals. Design the control plane. Install the state ledger. Detect the drift. Every engagement, same method. Every organization, different terrain.", type: "text" },
  { title: "Three Tiers", type: "pricing" },
  { title: "Let's talk.", content: "If your operations break in patterns, I can help.", type: "cta" },
];

// ====== CASCADE GRAPH NODES ======
export const cascadeNodes = [
  { id: "terrain", label: "Terrain", desc: "The operational surface decisions travel across", stage: 1,
    examples: ["Tool defaults chosen at founding", "Slack vs. email as primary channel", "Folder structure and naming conventions"] },
  { id: "grain", label: "Grain", desc: "What the environment makes easy or hard", stage: 1,
    examples: ["Slack DM is faster than ticketing system", "Template folder buried 4 clicks deep", "Verbal handoffs easier than written briefs"] },
  { id: "adaptation", label: "Behavioral Adaptation", desc: "People take the path of least resistance", stage: 2,
    examples: ["Team uses workarounds daily", "Decisions made in DMs, not systems", "Escalation by default instead of ownership"] },
  { id: "nexus", label: "Nexus", desc: "Where dependencies concentrate", stage: 2,
    examples: ["One person bridges all teams", "Single point of vendor contact", "Founder holds all pricing knowledge"] },
  { id: "pattern", label: "Social Pattern", desc: "Behaviors cluster into group rhythms", stage: 3,
    examples: ["'Check with the founder' becomes default", "New hires learn workarounds in week 1", "Meeting culture replaces async decisions"] },
  { id: "memory", label: "Institutional Memory", desc: "How we do things here", stage: 4,
    examples: ["14-day onboarding accepted as normal", "Nobody questions the 3-tool stack", "Process docs exist but nobody reads them"] },
  { id: "identity", label: "System Identity", desc: "Culture crystallizes, self-reinforcing", stage: 5,
    examples: ["'We're a hands-on company'", "'That's just how it works here'", "Structural problems narrated as values"] },
  { id: "drift", label: "Drift", desc: "Behavior diverges from design over time", stage: 3,
    examples: ["SOPs outdated within 90 days", "Quality checks become informal", "Decision rights blur after reorg"] },
  { id: "stateledger", label: "State Ledger", desc: "Tracks what's decided vs. still open", stage: 4,
    examples: ["Open → Decided → Shipped → Frozen", "Prevents relitigating closed decisions", "Reopen rules require evidence"] },
  { id: "controlplane", label: "Control Plane", desc: "Who decides what, under what conditions", stage: 3,
    examples: ["Decision rights matrix", "Escalation thresholds", "Authority boundaries by role"] },
];

export const cascadeLinks = [
  { source: "terrain", target: "grain" },
  { source: "grain", target: "adaptation" },
  { source: "terrain", target: "nexus" },
  { source: "adaptation", target: "pattern" },
  { source: "nexus", target: "pattern" },
  { source: "pattern", target: "memory" },
  { source: "pattern", target: "drift" },
  { source: "memory", target: "identity" },
  { source: "controlplane", target: "pattern" },
  { source: "stateledger", target: "memory" },
  { source: "drift", target: "adaptation" },
  { source: "controlplane", target: "drift" },
];
