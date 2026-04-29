import { Pill } from "../Pill";

export function FormulationScreen() {
  const differential = [
    {
      label: "Tropical CP",
      match: "fits",
      traits: "Childhood onset · Indian · no alcohol · often SPINK1",
    },
    {
      label: "Hereditary (PRSS1 / CFTR)",
      match: "possible",
      traits: "Young onset, recurrent AP → CP · FH negative here",
    },
    {
      label: "Idiopathic early-onset",
      match: "possible",
      traits: "< 35 y · no alcohol · FH neg · SPINK1 / CFTR on panel",
    },
    {
      label: "Hyperparathyroid-induced",
      match: "rule-out",
      traits: "Renal stones co-existent → iPTH / Ca pending",
    },
  ];

  const gaps = {
    history: [
      "Weight loss — quantum & timeline?",
      "Neonatal jaundice · meconium ileus (CFTR)",
      "Family h/o pancreatitis or pancreatic cancer",
      "Cassava · tapioca in diet (tropical CP)",
    ],
    investigations: [
      "MRCP — Cambridge grade · CBD · calculi",
      "CECT abdomen — calcifications · duct · pseudocyst",
      "Faecal elastase-1 — EPI gold-standard",
      "Genetic panel — SPINK1 · PRSS1 · CFTR",
      "IgG4 — rule out autoimmune",
    ],
  };

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // CR · 04 · formulation
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Clinical formulation
          </h2>
          <Pill tone="coral">Draft</Pill>
        </div>
      </div>

      <div className="flex-1 px-6 py-4 overflow-y-auto space-y-4">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Working diagnosis
          </div>
          <div className="border border-teal-200 bg-teal-50 px-3 py-2.5">
            <div className="text-[12.5px] text-ink font-medium leading-snug">
              Advanced chronic pancreatitis — Tropical / Idiopathic (SPINK1
              suspect)
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <Pill tone="teal">EPI · steatorrhoea</Pill>
              <Pill tone="coral">Type 3c DM</Pill>
              <Pill tone="mint">Biliary · ↑ ALP</Pill>
            </div>
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Why · in four lines
          </div>
          <ul className="space-y-1.5 text-[11.5px] text-ink/85 leading-snug">
            <li>
              <span className="font-mono text-coral-700 text-[10px]">1 ·</span>{" "}
              Type A → Type B pain · 13 y of epigastric-to-back pain is the
              textbook CP trajectory.
            </li>
            <li>
              <span className="font-mono text-coral-700 text-[10px]">2 ·</span>{" "}
              Steatorrhoea + weight loss → exocrine insufficiency.
            </li>
            <li>
              <span className="font-mono text-coral-700 text-[10px]">3 ·</span>{" "}
              HbA1c 9.1 % · lean · young · no family Hx → endocrine (Type 3c).
            </li>
            <li>
              <span className="font-mono text-coral-700 text-[10px]">4 ·</span>{" "}
              Onset at age 12 · no alcohol · Indian · SPINK1 is the
              highest-yield gene.
            </li>
          </ul>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Differential · ranked
          </div>
          <div className="border border-sand overflow-hidden">
            {differential.map((d, i) => (
              <div
                key={d.label}
                className={`px-3 py-2 ${
                  i !== differential.length - 1 ? "border-b border-sand/60" : ""
                } ${d.match === "fits" ? "bg-teal-50/60" : "bg-bone/30"}`}
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-[12px] text-ink font-medium">
                    {d.label}
                  </span>
                  <span
                    className={`text-[9.5px] font-mono uppercase tracking-wider ml-auto ${
                      d.match === "fits"
                        ? "text-teal-700"
                        : d.match === "possible"
                          ? "text-coral-700"
                          : "text-ink/75"
                    }`}
                  >
                    {d.match}
                  </span>
                </div>
                <div className="text-[10.5px] text-ink/80 italic mt-0.5 leading-snug">
                  {d.traits}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-coral-200 bg-coral-100/40 overflow-hidden">
          <div className="px-3 py-2 bg-coral-100 border-b border-coral-200 flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
              ⚠ Gaps · before committing
            </span>
            <span className="text-[10px] font-mono text-coral-700">
              {gaps.history.length + gaps.investigations.length}
            </span>
          </div>
          <div className="grid grid-cols-2 divide-x divide-coral-200/50">
            <div className="px-3 py-2">
              <div className="text-[9.5px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
                Ask on rounds
              </div>
              <ul className="space-y-0.5">
                {gaps.history.map((g) => (
                  <li
                    key={g}
                    className="text-[10.5px] text-ink/85 leading-snug"
                  >
                    — {g}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-3 py-2">
              <div className="text-[9.5px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
                Order today
              </div>
              <ul className="space-y-0.5">
                {gaps.investigations.map((g) => (
                  <li
                    key={g}
                    className="text-[10.5px] text-ink/85 leading-snug"
                  >
                    — {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          ← Labs
        </button>
        <button className="flex-[1.4] bg-teal-700 text-paper text-sm py-3 font-medium">
          Refined dx + plan →
        </button>
      </div>
    </div>
  );
}
