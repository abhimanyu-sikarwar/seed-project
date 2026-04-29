import { Pill } from "../Pill";
import { StepNav, SectionFooter } from "./DemographicsReviewScreen";

export function BulletProseToggleScreen() {
  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={3} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 13 · state · bullet ↔ prose
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Hospital course
          </h2>
          <div className="inline-flex border border-sand bg-bone/40 p-0.5 text-[10px] font-mono uppercase tracking-wider">
            <button className="px-3 py-1 text-ink/75">
              Bullets
            </button>
            <button className="px-3 py-1 bg-teal-700 text-paper">
              Prose
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto">
        <div className="border border-sand bg-paper p-4 relative">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-3">
            — Prose mode · generated from bullets
          </div>
          <p className="text-[13px] text-ink/90 leading-relaxed">
            Mr. Ramesh Kumar, 47 year old male, was admitted on 18-Apr-2026 with
            two episodes of hematemesis totalling approximately 500 ml and
            altered sensorium. On admission his vitals showed BP 96/60 mmHg and
            HR 108/min. He was started on octreotide infusion, terlipressin, and
            prophylactic cefotaxime, with blood products arranged.
          </p>
          <p className="text-[13px] text-ink/90 leading-relaxed mt-3">
            On day 1, upper GI endoscopy revealed large oesophageal varices
            with cherry-red spots. Four variceal bands were applied and
            haemostasis was achieved. He was continued on PPI infusion and
            received 20% albumin. By day 2 he had no rebleed. A therapeutic
            ascitic tap drained 1.2 L of straw-coloured fluid (SAAG 1.4,
            neutrophil count 140, no evidence of SBP).
          </p>
          <p className="text-[13px] text-ink/90 leading-relaxed mt-3">
            His encephalopathy improved on lactulose and he was transitioned
            from terlipressin to oral carvedilol 3.125 mg BD. By day 3 (today),
            he was stable, tolerating orals, passing normal motion, with a clear
            sensorium — suitable for discharge on the medications outlined
            below, with OPD follow-up in two weeks.
          </p>

          <div className="absolute bottom-3 right-3">
            <Pill tone="coral">3 paragraphs · ≈ 170 words</Pill>
          </div>
        </div>

        <div className="mt-4 text-[11px] text-ink/75 leading-relaxed px-1">
          Prose is regenerated from the bullets each time you toggle. Edits made
          in either mode sync back — choose the format you want in the final
          PDF.
        </div>
      </div>

      <SectionFooter prev="Bullets view" next="Investigations →" />
    </div>
  );
}
