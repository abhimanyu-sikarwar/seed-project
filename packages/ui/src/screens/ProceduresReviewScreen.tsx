import { Pill } from "../Pill";
import { StepNav, SectionFooter } from "./DemographicsReviewScreen";

export function ProceduresReviewScreen() {
  const procedures = [
    {
      name: "Upper GI Endoscopy + Variceal Band Ligation",
      date: "2026-04-19 · 10:30",
      op: "Dr. [your name]",
      findings: [
        "Oesophageal varices Grade III, cherry-red spots at 32 cm",
        "4 bands applied successfully · haemostasis achieved",
        "Mild portal hypertensive gastropathy, no gastric varices",
      ],
      anaesthesia: "Topical lignocaine + IV midazolam 2 mg",
    },
    {
      name: "Diagnostic abdominal paracentesis",
      date: "2026-04-20 · 16:00",
      op: "Dr. [your name]",
      findings: [
        "1.2 L straw-coloured ascitic fluid drained",
        "SAAG 1.4 · neutrophil count 140 · albumin 0.9 g/dL",
        "No evidence of SBP",
      ],
      anaesthesia: "Local · 2% lignocaine",
    },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={5} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 09 · review · procedures
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Procedures
          </h2>
        </div>
        <Pill tone="bone">2 of 2</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-4">
        {procedures.map((p) => (
          <div
            key={p.name}
            className="border border-sand bg-paper p-4"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-ink leading-snug flex-1">
                {p.name}
              </h3>
              <span className="text-[10px] font-mono uppercase tracking-wider text-ink/75 shrink-0">
                {p.date}
              </span>
            </div>
            <div className="text-[11px] text-ink/80 mt-1 font-mono">
              Operator: {p.op} · Anaesthesia: {p.anaesthesia}
            </div>
            <ul className="mt-3 space-y-1.5">
              {p.findings.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1 h-1 bg-teal-700 shrink-0" />
                  <span className="text-[12.5px] text-ink/85 leading-snug">
                    {f}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <button className="w-full border border-dashed border-sand text-sm text-ink/75 py-3 font-mono uppercase tracking-wider">
          + Add procedure
        </button>
      </div>

      <SectionFooter prev="Investigations" next="Medications →" />
    </div>
  );
}
