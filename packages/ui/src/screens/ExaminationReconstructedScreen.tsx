import { Pill } from "../Pill";

export function ExaminationReconstructedScreen() {
  const abd = [
    ["Inspection", "No scar / sinus / fistula"],
    ["Palpation", "Normal temperature · no superficial / deep tenderness"],
    ["Auscultation", "Bowel sounds present"],
    ["Percussion", "Tympanic resonance"],
    ["Renal angle", "Non-tender"],
    ["Hernial orifices", "Patent"],
  ] as const;

  const systemic = ["Chest", "CVS", "CNS", "MSK"] as const;

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // CR · 02 · examination
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Examination · reconstructed
          </h2>
          <Pill tone="bone">2 / 5</Pill>
        </div>
      </div>

      <div className="flex-1 px-6 py-4 overflow-y-auto space-y-4">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — General (GPE)
          </div>
          <div className="border border-sand bg-bone/30 px-3 py-2.5 space-y-1 text-[11.5px] text-ink/85">
            <div className="flex items-baseline gap-2">
              <span className="w-1 h-1 bg-ink/35" />
              Moderate built
            </div>
            <div className="flex items-baseline gap-2">
              <span className="w-1 h-1 bg-ink/35" />
              No pallor · icterus · cyanosis · lymphadenopathy · edema
            </div>
            <div className="flex items-baseline gap-2">
              <span className="w-1 h-1 bg-ink/35" />
              No micronutrient deficiency signs
            </div>
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Per abdomen
          </div>
          <div className="border border-sand bg-bone/30 overflow-hidden">
            {abd.map(([k, v], i) => (
              <div
                key={k}
                className={`flex items-baseline gap-3 px-3 py-1.5 text-[11.5px] ${
                  i !== abd.length - 1 ? "border-b border-sand/60" : ""
                }`}
              >
                <div className="w-28 font-mono uppercase tracking-[0.1em] text-[10px] text-ink/75 shrink-0">
                  {k}
                </div>
                <div className="flex-1 text-ink/85 leading-snug">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Systemic
          </div>
          <div className="flex flex-wrap gap-1.5">
            {systemic.map((s) => (
              <span
                key={s}
                className="border border-sand bg-bone/40 px-2.5 py-0.5 text-[10.5px] text-ink/75 font-mono"
              >
                {s} · WNL
              </span>
            ))}
          </div>
        </div>

        <div className="border border-coral-200 bg-coral-100/40 overflow-hidden">
          <div className="px-3 py-2 bg-coral-100 border-b border-coral-200 flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
              ⚠ What wasn't examined
            </span>
            <span className="text-[10px] font-mono text-coral-700">3</span>
          </div>
          <div className="px-3 py-2 text-[10.5px] text-ink/70 italic border-b border-coral-200/60 leading-snug">
            Gaps the style picker flags for a 25 y/o with CP — consider before
            rounds.
          </div>
          <ul className="px-3 py-2 space-y-1.5">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 bg-coral-500 shrink-0" />
              <div className="flex-1">
                <div className="text-[11.5px] text-ink/90 leading-snug">
                  Kayser-Fleischer rings
                </div>
                <div className="text-[10px] text-ink/75 italic">
                  Rare but &lt; 40 y · Wilson's on differential.
                </div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 bg-coral-500 shrink-0" />
              <div className="flex-1">
                <div className="text-[11.5px] text-ink/90 leading-snug">
                  Epigastric fullness / mass
                </div>
                <div className="text-[10px] text-ink/75 italic">
                  Pseudocyst — must document presence / absence.
                </div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 bg-coral-500 shrink-0" />
              <div className="flex-1">
                <div className="text-[11.5px] text-ink/90 leading-snug">
                  Weight & BMI · documented quantum
                </div>
                <div className="text-[10px] text-ink/75 italic">
                  Weight loss mentioned but not quantified.
                </div>
              </div>
            </li>
          </ul>
          <div className="px-3 py-1.5 bg-coral-100/60 border-t border-coral-200 text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
            Add to rounds checklist →
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          ← History
        </button>
        <button className="flex-[1.4] bg-teal-700 text-paper text-sm py-3 font-medium">
          Investigations →
        </button>
      </div>
    </div>
  );
}
