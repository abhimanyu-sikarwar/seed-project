import { Pill } from "../Pill";
import { StepNav, SectionFooter } from "./DemographicsReviewScreen";

export function RedFlagsReviewScreen() {
  const redFlags = [
    "Vomiting blood (fresh red or coffee-ground) — even a small amount",
    "Black tarry stools or fresh blood per rectum",
    "Confusion, drowsiness, difficulty recognising family",
    "Sudden abdominal swelling or pain with fever",
    "Weight gain > 1 kg in 48 hours",
    "Yellowing of eyes worsening over days",
  ];

  const dailyInstructions = [
    "Weigh yourself at same time every morning — record in diary",
    "Take medications exactly on schedule; set phone reminders",
    "Strict alcohol abstinence — zero, including ayurvedic tonics",
    "Salt-restricted diet — no chutney, papad, packaged snacks",
    "Drink max 1 litre fluid per day (including tea, milk, water)",
    "Avoid NSAID painkillers (Diclofenac, Ibuprofen) — use paracetamol only if needed",
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={8} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 12 · review · red flags + instructions
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Red flags &amp; patient instructions
          </h2>
        </div>
        <Pill tone="coral">Critical</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-5">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700 mb-2 flex items-center gap-2">
            ⚠ Return to hospital immediately if
          </div>
          <ul className="bg-coral-100/60 border border-coral-200 divide-y divide-coral-200/60 overflow-hidden">
            {redFlags.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2.5 px-3 py-2.5"
              >
                <span className="mt-1.5 w-1.5 h-1.5 bg-coral-500 shrink-0" />
                <span className="text-[12.5px] text-ink/90 leading-snug">
                  {f}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-2">
            — Daily instructions for patient / family
          </div>
          <ul className="space-y-1.5">
            {dailyInstructions.map((d) => (
              <li key={d} className="flex items-start gap-2.5">
                <span className="mt-1.5 w-1 h-1 bg-teal-700 shrink-0" />
                <span className="text-[12.5px] text-ink/85 leading-snug">
                  {d}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-sand bg-bone/30 px-3 py-2.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
            Language note
          </div>
          <p className="text-xs text-ink/80">
            Patient copy will be generated in Hindi + English side-by-side.
          </p>
        </div>
      </div>

      <SectionFooter prev="Follow-up" next="Preview PDF →" />
    </div>
  );
}
