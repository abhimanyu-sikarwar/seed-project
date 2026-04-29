import { Pill } from "../Pill";

export function RefinedDxPlanScreen() {
  const plan = [
    {
      axis: "Pain",
      approach: "WHO ladder · antioxidants · assess ductal obstruction",
      downstream: "Endotherapy vs surgery on MRCP",
    },
    {
      axis: "Exocrine (EPI)",
      approach: "PERT — lipase ≥ 40 000–50 000 IU / meal",
      downstream: "Reassess steatorrhoea at 6 weeks",
    },
    {
      axis: "Endocrine (Type 3c)",
      approach: "Basal insulin · avoid sulfonylureas",
      downstream: "Glucagon-deficient · counsel hypo risk",
    },
    {
      axis: "Biliary · ↑ ALP",
      approach: "MRCP first · ERCP / surgery if CBD stricture",
      downstream: "Coordinate with GI surgery if dilated",
    },
    {
      axis: "Nutrition",
      approach: "MCT-rich diet · fat-soluble vitamins A · D · E · K",
      downstream: "BMI trend, MUAC, DEXA at 1 year",
    },
    {
      axis: "Genetic · long-term",
      approach: "SPINK1 · PRSS1 · CFTR panel · counselling if PRSS1+",
      downstream: "Cancer surveillance — lifetime risk ↑ in hereditary CP",
    },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // CR · 05 · refined dx + plan
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Refined diagnosis
          </h2>
          <Pill tone="teal">Ready to present</Pill>
        </div>
      </div>

      <div className="flex-1 px-6 py-4 overflow-y-auto space-y-4">
        <div className="border border-teal-200 bg-teal-50 px-3 py-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-1.5">
            — One-paragraph formulation
          </div>
          <p className="text-[12px] text-ink/90 leading-relaxed">
            25-year-old male, non-alcoholic, non-smoker, with a{" "}
            <em className="text-coral-700 not-italic">13-year</em> history of
            recurrent severe epigastric pain radiating to the back — progressed
            from Type A to continuous Type B — complicated by exocrine
            pancreatic insufficiency (steatorrhoea, weight loss) and Type 3c
            pancreatogenic diabetes (HbA1c 9.1 %), with an isolated ALP
            elevation suggesting biliary involvement. Consistent with{" "}
            <em className="text-coral-700 not-italic">
              advanced chronic pancreatitis
            </em>
            , aetiology most likely tropical / idiopathic (SPINK1-associated),
            biliary complication to be delineated on MRCP and CECT.
          </p>
          <div className="flex items-center gap-2 mt-2 text-[9.5px] font-mono uppercase tracking-[0.15em] text-ink/75">
            <span>Style — HPB teacher</span>
            <span className="ml-auto text-coral-700">Copy · Edit</span>
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Management · principle-based
          </div>
          <div className="border border-sand overflow-hidden">
            {plan.map((p, i) => (
              <div
                key={p.axis}
                className={`px-3 py-2 ${
                  i !== plan.length - 1 ? "border-b border-sand/60" : ""
                } bg-bone/30`}
              >
                <div className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-700" />
                  <span className="text-[11.5px] text-ink font-medium">
                    {p.axis}
                  </span>
                </div>
                <div className="text-[11px] text-ink/85 leading-snug mt-0.5 pl-3.5">
                  {p.approach}
                </div>
                <div className="text-[10px] text-ink/75 italic leading-snug pl-3.5 mt-0.5">
                  ↳ {p.downstream}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-sand bg-bone/30 px-3 py-2.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
            Export
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="border border-sand bg-paper px-2.5 py-0.5 text-[10px] font-mono text-ink/70">
              Rounds card
            </span>
            <span className="border border-sand bg-paper px-2.5 py-0.5 text-[10px] font-mono text-ink/70">
              Presentation notes
            </span>
            <span className="border border-sand bg-paper px-2.5 py-0.5 text-[10px] font-mono text-ink/70">
              PDF
            </span>
            <span className="border border-sand bg-paper px-2.5 py-0.5 text-[10px] font-mono text-ink/70">
              WhatsApp → SR
            </span>
          </div>
        </div>

        <div className="text-[10px] text-ink/75 italic leading-snug">
          For teaching support. Not a clinical decision tool. Every plan line
          is suggested — the doctor signs.
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          ← Formulation
        </button>
        <button className="flex-[1.4] bg-coral-700 text-paper text-sm py-3 font-medium hover:bg-coral-800">
          Save to case
        </button>
      </div>
    </div>
  );
}
