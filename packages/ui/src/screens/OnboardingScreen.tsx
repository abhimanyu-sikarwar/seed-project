import { Pill } from "../Pill";

export function OnboardingScreen() {
  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 01 · onboarding
        </div>
        <h1 className="font-display text-4xl text-ink mt-2 leading-[1.05]">
          seed<em className="italic text-coral-600">-project</em>
        </h1>
        <p className="text-xs text-ink/70 mt-2 leading-relaxed">
          AI-assisted discharge summary drafts from photos of handwritten case
          sheets. Built for gastroenterology.
        </p>
      </div>

      <div className="flex-1 px-6 py-6 space-y-5 overflow-y-auto">
        <div>
          <label className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
            Mobile number
          </label>
          <div className="mt-1.5 flex items-center gap-2 border border-sand rounded-lg bg-bone/40 px-3 py-2.5">
            <span className="text-sm text-ink/80 font-mono">+91</span>
            <span className="text-sm text-ink">98XXX XXXXX</span>
          </div>
        </div>

        <div>
          <label className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
            NMC registration no.
          </label>
          <div className="mt-1.5 border border-sand rounded-lg bg-bone/40 px-3 py-2.5 text-sm text-ink">
            UP/MBBS/94821
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
              Speciality
            </label>
            <div className="mt-1.5 border border-sand rounded-lg bg-bone/40 px-3 py-2.5 text-sm text-ink">
              Gastroenterology
            </div>
          </div>
          <div>
            <label className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
              Hospital
            </label>
            <div className="mt-1.5 border border-sand rounded-lg bg-bone/40 px-3 py-2.5 text-sm text-ink/75">
              [Your hospital]
            </div>
          </div>
        </div>

        <div className="bg-mint-100 border border-mint-200 p-4">
          <div className="flex items-start gap-2.5">
            <div className="w-4 h-4 rounded border-2 border-teal-700 bg-teal-700 shrink-0 mt-0.5 flex items-center justify-center">
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                <path
                  d="M1 3L3 5L7 1"
                  stroke="#F5F1EA"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="text-[11px] text-ink/80 leading-relaxed">
              I understand that patient photos pass through Anthropic (US) for
              extraction and are never stored. I will obtain patient consent
              before uploading any case sheet. India DPDP Act applies.
            </div>
          </div>
        </div>

        <Pill tone="coral">Step 1 of 2 — OTP next</Pill>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30">
        <button className="w-full bg-teal-700 text-paper text-sm font-medium py-3 tracking-wide">
          Send OTP →
        </button>
        <div className="text-center mt-3 text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
          NMC verification · 24h manual review after signup
        </div>
      </div>
    </div>
  );
}
