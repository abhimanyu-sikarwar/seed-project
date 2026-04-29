import { Pill } from "../Pill";

export function StylePickerScreen() {
  const styles = [
    {
      id: "hpb",
      name: "HPB teacher",
      institute: "Hepato-pancreato-biliary",
      subhead: "Large-duct CP · chronic pancreatitis · pancreatic masses",
      sample:
        "Asks what's missing before asserting. Teaches pain-pattern evolution (Type A → Type B) and EPI diagnosis by FE-1.",
      selected: true,
    },
    {
      id: "house-style",
      name: "House style",
      institute: "Structured progress note",
      subhead: "Chronological review · Indian case mix",
      sample:
        "Formatted like a structured progress note: Apparently well → chronology → negatives → functional impact.",
    },
    {
      id: "gi-onc",
      name: "GI Oncology mentor",
      institute: "Surgical GI · resectability-first",
      subhead: "Resectability-first · staging workups · tumour-board framing",
      sample:
        "Frames cases around resectability, vascular involvement, adjuvant sequencing.",
    },
    {
      id: "house",
      name: "Senior resident",
      institute: "Generic · no personality overlay",
      subhead: "Neutral textbook formulation · no teacher voice",
      sample: "Plain differential + next investigations, nothing stylised.",
    },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // CR · A · teaching style
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Teaching style
          </h2>
          <Pill tone="bone">1 active</Pill>
        </div>
        <p className="text-[11px] text-ink/80 mt-2 leading-relaxed">
          Pick the voice the case review should sound like. Changes the
          formulation tone, the questions asked, and which gaps get flagged.
        </p>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-3">
        {styles.map((s) => (
          <label
            key={s.id}
            className={`block border px-3 py-3 cursor-pointer ${
              s.selected
                ? "border-coral-300 bg-coral-100/40"
                : "border-sand bg-bone/30"
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`mt-0.5 w-4 h-4 border-2 flex items-center justify-center shrink-0 ${
                  s.selected
                    ? "border-coral-500 bg-coral-500"
                    : "border-sand bg-paper"
                }`}
              >
                {s.selected && (
                  <div className="w-1.5 h-1.5 bg-paper" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-sm text-ink font-medium leading-tight">
                    {s.name}
                  </span>
                  {s.selected && <Pill tone="coral">Active</Pill>}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mt-0.5">
                  {s.institute}
                </div>
                <div className="text-[11.5px] text-ink/80 mt-1.5 leading-snug">
                  {s.subhead}
                </div>
                <div className="text-[10.5px] text-ink/75 italic mt-1 leading-snug border-l-2 border-sand pl-2">
                  {s.sample}
                </div>
              </div>
            </div>
          </label>
        ))}

        <button className="w-full border border-dashed border-sand bg-paper px-3 py-3 text-left">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
            + Custom
          </div>
          <div className="text-[12px] text-ink/75 mt-1 leading-snug">
            Paste a transcript or describe a style. Used only for this case.
          </div>
        </button>

        <div className="border border-sand bg-bone/40 px-3 py-2.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
            Scope note
          </div>
          <div className="text-[10.5px] text-ink/75 leading-snug">
            Teaching styles mimic framing and language, not identity. The AI
            does not speak on behalf of any named person and is never a
            substitute for specialist consultation.
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          ← Back
        </button>
        <button className="flex-[1.4] bg-teal-700 text-paper text-sm py-3 font-medium">
          Use style →
        </button>
      </div>
    </div>
  );
}
