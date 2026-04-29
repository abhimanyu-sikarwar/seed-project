import { Pill } from "../Pill";
import { StepNav, SectionFooter } from "./DemographicsReviewScreen";

export function MedicationsReviewScreen() {
  const meds = [
    ["Carvedilol", "3.125 mg", "BD", "Continue · titrate to HR 55–60"],
    ["Lactulose", "20 ml", "TDS", "Target 2–3 soft stools/day"],
    ["Rifaximin", "550 mg", "BD", "Secondary HE prophylaxis"],
    ["Pantoprazole", "40 mg", "OD", "Before breakfast · 8 weeks"],
    ["Furosemide", "40 mg", "OD", "Morning · hold if SBP < 90"],
    ["Spironolactone", "100 mg", "OD", "Morning"],
    ["Vitamin K", "10 mg", "OD", "× 3 days"],
    ["Thiamine", "100 mg", "OD", "× 30 days"],
  ] as const;

  const counsel = [
    "Strict alcohol abstinence — document on every visit",
    "Low-salt diet (< 2 g Na/day), fluid restriction to 1 L/day",
    "Daily weight check — alert if gain > 1 kg in 48 h",
    "Avoid NSAIDs, aminoglycosides, benzodiazepines",
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={6} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 10 · review · medications
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Discharge medications
          </h2>
        </div>
        <Pill tone="mint">8 meds</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-5">
        <div className="border border-sand overflow-hidden">
          <div className="grid grid-cols-[1.6fr_0.9fr_0.6fr_1.6fr] bg-bone/60 text-[9px] font-mono uppercase tracking-[0.15em] text-ink/80 px-3 py-2">
            <div>Drug</div>
            <div>Dose</div>
            <div>Freq</div>
            <div>Notes</div>
          </div>
          <div className="divide-y divide-sand/70">
            {meds.map(([drug, dose, freq, notes]) => (
              <div
                key={drug}
                className="grid grid-cols-[1.6fr_0.9fr_0.6fr_1.6fr] px-3 py-2.5 items-baseline text-[12.5px]"
              >
                <div className="text-ink font-medium">{drug}</div>
                <div className="text-ink/80">{dose}</div>
                <div className="text-ink/80 font-mono">{freq}</div>
                <div className="text-ink/80 text-[11.5px] leading-snug">
                  {notes}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-2">
            — Counselling + precautions
          </div>
          <ul className="space-y-1.5">
            {counsel.map((c) => (
              <li key={c} className="flex items-start gap-2.5">
                <span className="mt-1.5 w-1 h-1 bg-coral-500 shrink-0" />
                <span className="text-[12.5px] text-ink/85 leading-snug">
                  {c}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SectionFooter prev="Procedures" next="Follow-up →" />
    </div>
  );
}
