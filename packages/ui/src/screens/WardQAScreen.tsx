import { Pill } from "../Pill";

export function WardQAScreen() {
  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // CR · Q · ward questions
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Ward questions
          </h2>
          <Pill tone="bone">Bed B-5</Pill>
        </div>
        <p className="text-[10.5px] text-ink/75 mt-1.5 italic leading-snug">
          One score, one protocol — quick answers tied to the open case.
        </p>
      </div>

      <div className="flex-1 px-6 py-4 overflow-y-auto space-y-4">
        <div className="bg-bone/60 border border-sand px-3 py-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700 mb-0.5">
            You · 09:34
          </div>
          <div className="text-[12px] text-ink/90 leading-snug">
            EDPAC score in pancreatic diabetes?
          </div>
        </div>

        <div className="border border-sand bg-paper px-3 py-2.5">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700">
              AI · teacher style
            </span>
            <span className="text-[9.5px] font-mono text-ink/75 ml-auto">
              answered · 6 s
            </span>
          </div>
          <p className="text-[11.5px] text-ink/90 leading-snug">
            No score by that name in the literature. You may mean the{" "}
            <em className="text-coral-700 not-italic">
              Ewald–Hardt criteria
            </em>{" "}
            for Type 3c diabetes.
          </p>
          <div className="mt-2 rounded-lg bg-bone/50 border border-sand px-2.5 py-1.5">
            <div className="text-[9.5px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
              Ewald–Hardt · all 3 needed
            </div>
            <ol className="space-y-0.5 text-[10.5px] text-ink/85 leading-snug list-none">
              <li>
                <span className="text-coral-700 font-mono">1</span> · EPI —
                FE-1 &lt; 200 µg / g
              </li>
              <li>
                <span className="text-coral-700 font-mono">2</span> ·
                Pathological pancreatic imaging
              </li>
              <li>
                <span className="text-coral-700 font-mono">3</span> · Absence
                of T1DM autoantibodies
              </li>
            </ol>
          </div>
          <div className="text-[10px] text-ink/75 italic mt-1.5 leading-snug">
            Your patient already has 2/3 likely — pending FE-1 and
            autoantibody panel.
          </div>
        </div>

        <div className="bg-bone/60 border border-sand px-3 py-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700 mb-0.5">
            You · 09:41
          </div>
          <div className="text-[12px] text-ink/90 leading-snug">
            Pre-op NPO, intra-op, post-op fluids for ERCP-PEP prevention?
          </div>
        </div>

        <div className="border border-sand bg-paper px-3 py-2.5">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700">
              AI · teacher style
            </span>
            <span className="text-[9.5px] font-mono text-ink/75 ml-auto">
              WATERFALL · NEJM 2023
            </span>
          </div>
          <div className="rounded-lg bg-ink/90 text-paper px-2.5 py-2 font-mono text-[10px] leading-relaxed">
            <div>PRE-OP · LR 500 mL bolus if high-risk · NPO ≥ 6 h solid</div>
            <div>INTRA · LR @ 1.5 mL/kg/h throughout</div>
            <div>POST · LR @ 3 mL/kg/h × 2 h → 1.5 mL/kg/h × 6 h</div>
            <div className="text-coral-300">
              + Rectal indomethacin 100 mg · DOC
            </div>
            <div className="text-coral-300">+ Amylase at 2–4 h post-ERCP</div>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Pill tone="teal">LR always · not NS</Pill>
            <Pill tone="coral">Avoid aggressive bolus</Pill>
          </div>
          <div className="text-[10px] text-ink/75 italic mt-1.5 leading-snug">
            WATERFALL overturned Buxbaum 2014 · Mok 2017 — moderate LR is now
            standard; aggressive volume risks pulmonary oedema.
          </div>
        </div>

        <div className="border border-dashed border-sand bg-bone/20 px-3 py-2">
          <div className="text-[9.5px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
            Suggested · same case
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="border border-sand bg-paper px-2.5 py-0.5 text-[10px] text-ink/70">
              FE-1 cut-off · severity
            </span>
            <span className="border border-sand bg-paper px-2.5 py-0.5 text-[10px] text-ink/70">
              SPINK1 yield in Indian CP
            </span>
            <span className="border border-sand bg-paper px-2.5 py-0.5 text-[10px] text-ink/70">
              MCT vs LCT nutrition
            </span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30">
        <div className="flex items-center gap-2 border border-sand bg-paper px-3 py-2">
          <span className="text-coral-700 font-mono text-[12px]">›</span>
          <span className="flex-1 text-[11.5px] text-ink/75 italic">
            Ask anything about this case…
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700">
            Send
          </span>
        </div>
        <div className="text-center text-[9.5px] font-mono uppercase tracking-[0.15em] text-ink/75 mt-2">
          Teaching aid · not a decision tool
        </div>
      </div>
    </div>
  );
}
