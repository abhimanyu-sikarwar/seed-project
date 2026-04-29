import { Pill } from "../Pill";

export function DemographicsReviewScreen() {
  const fields = [
    ["Name", "Patient K.", "high"],
    ["Age / Sex", "47 / Male", "high"],
    ["UHID", "MRD-2026-48291", "high"],
    ["Ward / Bed", "Gastro ICU · Bed 4", "high"],
    ["Admission date", "2026-04-18", "high"],
    ["Discharge date", "2026-04-21 (today)", "high"],
    ["Admitting consultant", "Dr. [your name]", "med"],
    ["Referring physician", "Dr. [referrer]", "low"],
  ] as const;

  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={1} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 05 · review · demographics
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Patient demographics
          </h2>
          <Pill tone="bone">Bullets</Pill>
        </div>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto">
        <div className="space-y-2.5">
          {fields.map(([label, value, confidence]) => (
            <div
              key={label}
              className="flex items-baseline gap-3 border-b border-sand/70 pb-2.5"
            >
              <div className="w-36 text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 shrink-0">
                {label}
              </div>
              <div className="flex-1 text-sm text-ink">{value}</div>
              <ConfidenceDot level={confidence} />
            </div>
          ))}
        </div>

        <div className="mt-5 bg-coral-100 border border-coral-200 px-3 py-2.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700 mb-1">
            ⚠ confirm
          </div>
          <div className="text-xs text-ink/80 leading-relaxed">
            Referring physician name was read at low confidence. Tap field to
            edit or leave blank.
          </div>
        </div>
      </div>

      <SectionFooter prev="Back" next="Diagnosis →" />
    </div>
  );
}

export function StepNav({ step, total }: { step: number; total: number }) {
  return (
    <div className="px-6 pt-6 pb-2 flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-1 flex-1 ${
            i < step ? "bg-teal-700" : i === step ? "bg-coral-500" : "bg-sand"
          }`}
        />
      ))}
    </div>
  );
}

export function ConfidenceDot({ level }: { level: "high" | "med" | "low" }) {
  const color =
    level === "high"
      ? "bg-teal-700"
      : level === "med"
        ? "bg-sage-400"
        : "bg-coral-500";
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-1.5 h-1.5 ${color}`} />
      <span className="text-[9px] font-mono uppercase tracking-wider text-ink/75">
        {level}
      </span>
    </div>
  );
}

export function SectionFooter({ prev, next }: { prev: string; next: string }) {
  return (
    <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
      <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
        ← {prev}
      </button>
      <button className="flex-[1.4] bg-teal-700 text-paper text-sm py-3 font-medium">
        {next}
      </button>
    </div>
  );
}
