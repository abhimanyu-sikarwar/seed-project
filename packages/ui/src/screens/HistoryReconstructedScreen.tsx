import { Pill } from "../Pill";

export function HistoryReconstructedScreen() {
  const hpi = [
    ["Site", "Epigastric"],
    ["Onset", "Acute"],
    ["Character", "Stabbing · constricting"],
    ["Radiation", "To back"],
    ["Severity", "NRS 10 / 10"],
    ["Aggravating", "Food ingestion (implied)"],
    ["Relieving", "None documented"],
    ["Associated", "Nausea · vomiting during episode"],
    ["Negatives", "No jaundice · fever · groin radiation"],
  ] as const;

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // CR · 01 · history reconstructed
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            History · reconstructed
          </h2>
          <Pill tone="bone">Patient · 25 / M</Pill>
        </div>
        <p className="text-[10.5px] text-ink/75 mt-1.5 leading-snug italic">
          Source — handwritten progress notes · 4 sheets · extracted by vision.
        </p>
      </div>

      <div className="flex-1 px-6 py-4 overflow-y-auto space-y-4">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Presenting · recurrent severe epigastric pain · 13 y
          </div>
          <div className="border border-sand bg-bone/30 overflow-hidden">
            {hpi.map(([k, v], i) => (
              <div
                key={k}
                className={`flex items-baseline gap-3 px-3 py-1.5 text-[11.5px] ${
                  i !== hpi.length - 1 ? "border-b border-sand/60" : ""
                }`}
              >
                <div className="w-24 font-mono uppercase tracking-[0.1em] text-[10px] text-ink/75 shrink-0">
                  {k}
                </div>
                <div className="flex-1 text-ink/85 leading-snug">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Pain evolution · critical for diagnosis
          </div>
          <div className="relative pl-6">
            <div className="absolute top-2 bottom-2 left-[5px] w-px bg-sand" />
            <div className="space-y-3">
              <div className="relative">
                <div className="absolute -left-6 top-1.5 w-3 h-3 border-2 bg-paper border-teal-700" />
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-ink/80">
                    2013 · onset
                  </span>
                  <Pill tone="mint">Type A</Pill>
                </div>
                <p className="text-[11.5px] text-ink/85 mt-0.5 leading-snug">
                  Episodes every 4 months · 4 days duration · intermittent.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -left-6 top-1.5 w-3 h-3 border-2 bg-paper border-coral-400" />
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-ink/80">
                    Last 3–4 y
                  </span>
                  <Pill tone="coral">Type B</Pill>
                </div>
                <p className="text-[11.5px] text-ink/85 mt-0.5 leading-snug">
                  Every 1–2 months · ≥ 20 days · now continuous.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -left-6 top-1.5 w-3 h-3 border-2 bg-coral-500 border-coral-500" />
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-ink/80">
                    19 Jan 2026
                  </span>
                  <Pill tone="coral">Current</Pill>
                </div>
                <p className="text-[11.5px] text-ink/85 mt-0.5 leading-snug">
                  Same character — constricting · stabbing · NRS 10 · to back.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-2 border border-coral-200 bg-coral-100/40 px-2.5 py-1.5 text-[10.5px] text-ink/80 leading-snug">
            <span className="font-mono uppercase tracking-[0.12em] text-coral-700 text-[9.5px]">
              ⚠ Hallmark —{" "}
            </span>
            A → B progression = advanced large-duct chronic pancreatitis.
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Additional · current episode
          </div>
          <ul className="space-y-1 text-[11.5px] text-ink/85 leading-snug">
            <li>
              <span className="font-mono text-[10px] text-ink/75">›</span> ↓
              appetite + weight loss (quantum not documented)
            </li>
            <li>
              <span className="font-mono text-[10px] text-ink/75">›</span> Stool
              Bristol 5 · foul-smelling · 3–4 × / day → steatorrhoea
            </li>
            <li>
              <span className="font-mono text-[10px] text-ink/75">›</span>{" "}
              Bloating · abdominal distension
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="border border-sand bg-bone/30 px-2.5 py-2">
            <div className="text-[9.5px] font-mono uppercase tracking-[0.15em] text-ink/75">
              Personal
            </div>
            <div className="text-[11px] text-ink/85 mt-0.5 leading-snug">
              Furniture delivery · lost job d/t pain. No ethanol · tobacco ·
              AYUSH.
            </div>
          </div>
          <div className="border border-sand bg-bone/30 px-2.5 py-2">
            <div className="text-[9.5px] font-mono uppercase tracking-[0.15em] text-ink/75">
              Past
            </div>
            <div className="text-[11px] text-ink/85 mt-0.5 leading-snug">
              Multiple admissions for pain · USG → renal stone · medically
              managed. No TB · no prior DM.
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          Source photos
        </button>
        <button className="flex-[1.4] bg-teal-700 text-paper text-sm py-3 font-medium">
          Examination →
        </button>
      </div>
    </div>
  );
}
