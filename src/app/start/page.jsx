import { TopoPattern, AnimatedTopoHighlight } from "@/components/TopoPattern";
import { tokens } from "@/lib/tokens";

export const metadata = {
  title: "Start",
  description: "Book a call or fill the intake form. If your operations break in patterns, let's talk.",
};

export default function StartPage() {
  return (
    <section className="relative overflow-hidden">
      <TopoPattern opacity={0.04} />
      <AnimatedTopoHighlight />
      <div className="relative max-w-3xl mx-auto px-6 py-20 sm:py-28 text-center">
        <h1 className="text-3xl font-bold mb-3 font-serif" style={{ color: tokens.colors.slateDark }}>
          If your operations break in patterns, let&apos;s talk.
        </h1>
        <p className="text-sm mb-12" style={{ color: tokens.colors.slate }}>
          Two ways to start. Pick whichever feels right.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {/* Book a call */}
          <div className="p-6 rounded-xl bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(74,4,4,0.08)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.colors.coral} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <h3 className="font-bold mb-2" style={{ color: tokens.colors.slateDark }}>Book a Call</h3>
            <p className="text-sm mb-4" style={{ color: tokens.colors.slate }}>
              30 minutes. I&apos;ll listen, ask a few questions, and tell you what I see.
            </p>
            <a href="#" className="block w-full py-2.5 rounded-lg text-sm font-medium transition-all hover:shadow-md text-center"
              style={{ background: tokens.colors.coral, color: "#fff" }}>
              Schedule on Calendly →
            </a>
          </div>

          {/* Intake form */}
          <div className="p-6 rounded-xl bg-white" style={{ border: "1px solid rgba(148,163,184,0.12)" }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(71,85,105,0.06)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.colors.slate} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <h3 className="font-bold mb-2" style={{ color: tokens.colors.slateDark }}>Fill the Intake Form</h3>
            <p className="text-sm mb-4" style={{ color: tokens.colors.slate }}>
              12 questions, ~10 minutes. I&apos;ll review and send you a Loom with my initial read within 48 hours.
            </p>
            <a href="#" className="block w-full py-2.5 rounded-lg text-sm font-medium transition-all text-center"
              style={{ background: "rgba(71,85,105,0.05)", color: tokens.colors.slate, border: "1px solid rgba(148,163,184,0.25)" }}>
              Start the intake →
            </a>
          </div>
        </div>

        {/* Channels */}
        <div className="space-y-3">
          <p className="text-sm font-medium" style={{ color: tokens.colors.slateDark }}>All channels</p>
          <div className="flex justify-center gap-6 text-sm flex-wrap" style={{ color: tokens.colors.slate }}>
            <a href="mailto:casey@grainops.co" className="hover:underline">casey@grainops.co</a>
            <span style={{ color: tokens.colors.slateLight }}>·</span>
            <a href="#" className="hover:underline">LinkedIn</a>
            <span style={{ color: tokens.colors.slateLight }}>·</span>
            <a href="#" className="hover:underline">Upwork</a>
            <span style={{ color: tokens.colors.slateLight }}>·</span>
            <a href="#" className="hover:underline">Contra</a>
          </div>
        </div>

        {/* What to expect */}
        <div className="mt-16 text-left max-w-md mx-auto">
          <h3 className="text-sm font-bold mb-4" style={{ color: tokens.colors.slateDark }}>What to expect</h3>
          <div className="space-y-3">
            {[
              { step: "1", text: "You book a call or fill the intake form." },
              { step: "2", text: "I review and send my initial read — patterns I see, whether an install is the right fit." },
              { step: "3", text: "If it's a fit, we scope the engagement together. You pick the tier and deliverables." },
              { step: "4", text: "We sign the SOW. I start mapping your terrain." },
            ].map((s) => (
              <div key={s.step} className="flex gap-3 items-start">
                <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: tokens.colors.coral }}>{s.step}</span>
                <p className="text-sm" style={{ color: tokens.colors.slate }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
