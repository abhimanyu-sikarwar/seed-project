import { Pill } from "../Pill";
import { StepNav, SectionFooter } from "./DemographicsReviewScreen";

export function InvestigationsReviewScreen() {
  const labs = [
    ["Hb", "6.8 → 9.4 g/dL", "After 2 PRBC transfusions"],
    ["Platelets", "48 → 82 × 10⁹/L", ""],
    ["INR", "1.9 → 1.5", "Post Vit-K + FFP"],
    ["Bilirubin", "4.2 mg/dL", "Direct 2.8"],
    ["AST / ALT", "124 / 68 U/L", ""],
    ["Albumin", "2.4 g/dL", "Supplemented × 3 days"],
    ["Creatinine", "1.1 mg/dL", "Stable"],
    ["Na / K", "131 / 4.2", "Mild hyponatraemia"],
  ] as const;

  const imaging = [
    ["USG Abdomen", "Coarse liver echotexture, moderate ascites, splenomegaly 15 cm, portal vein 14 mm"],
    ["UGI endoscopy", "Large oesophageal varices Grade III, cherry-red spots, 4 EVL bands applied. Mild PHG."],
  ] as const;

  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={4} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 08 · review · investigations
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Investigations
          </h2>
        </div>
        <Pill tone="bone">Bullets</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-5">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-2">
            — Laboratory (admission → discharge)
          </div>
          <div className="border border-sand divide-y divide-sand/70 overflow-hidden">
            {labs.map(([name, val, note]) => (
              <div key={name} className="flex items-baseline gap-3 px-3 py-2">
                <div className="w-20 text-[11px] font-mono uppercase tracking-wider text-ink/75 shrink-0">
                  {name}
                </div>
                <div className="flex-1 text-[13px] text-ink">{val}</div>
                {note && (
                  <div className="text-[11px] text-ink/75 italic">{note}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-2">
            — Imaging + endoscopy
          </div>
          <div className="space-y-2">
            {imaging.map(([name, val]) => (
              <div
                key={name}
                className="border border-sand bg-paper p-3"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-ink/75">
                  {name}
                </div>
                <p className="text-[13px] text-ink mt-1 leading-snug">{val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionFooter prev="Hospital course" next="Procedures →" />
    </div>
  );
}
