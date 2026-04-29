import { Pill } from "../Pill";

type Flag = "high" | "normal" | "low" | "alert";

export function InvestigationsReadoutScreen() {
  const labs: {
    name: string;
    value: string;
    flag: Flag;
    note?: string;
  }[] = [
    { name: "Hb", value: "14.4", flag: "normal" },
    { name: "TLC", value: "12 500", flag: "high", note: "Mild leukocytosis" },
    { name: "Platelets", value: "2.32 L", flag: "normal" },
    { name: "BUN / Urea", value: "17", flag: "normal" },
    { name: "Creatinine", value: "0.7", flag: "normal" },
    { name: "Na / K", value: "139 / 4.6", flag: "normal" },
    { name: "Bilirubin T / D", value: "0.49 / 0.07", flag: "normal" },
    { name: "Protein · Alb", value: "7.4 · 4.3", flag: "normal" },
    { name: "SGOT / SGPT", value: "25 / 31", flag: "normal" },
    {
      name: "Alk Phos",
      value: "159",
      flag: "alert",
      note: "Isolated ↑ · biliary involvement? CBD stricture?",
    },
    {
      name: "Amylase",
      value: "60",
      flag: "normal",
      note: "Normal ≠ no CP in advanced · acinar mass depleted",
    },
    {
      name: "Lipase",
      value: "76",
      flag: "normal",
      note: "Same — burnt-out exocrine parenchyma",
    },
    {
      name: "HbA1c",
      value: "9.1 %",
      flag: "alert",
      note: "Uncontrolled DM · consider Type 3c (pancreatogenic)",
    },
  ];

  const flagStyle = (f: Flag) =>
    f === "alert"
      ? "text-coral-700 bg-coral-100"
      : f === "high"
        ? "text-sage-400 bg-sage-100"
        : f === "low"
          ? "text-teal-700 bg-teal-50"
          : "text-ink/75 bg-bone";

  const flagGlyph = (f: Flag) =>
    f === "alert" ? "⚠" : f === "high" ? "↑" : f === "low" ? "↓" : "·";

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // CR · 03 · investigations read-out
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Investigations · read-out
          </h2>
          <Pill tone="coral">3 flagged</Pill>
        </div>
        <p className="text-[10.5px] text-ink/75 mt-1.5 italic leading-snug">
          Dated 13 Feb · HbA1c annotated May. AI highlights the three numbers
          that change the differential.
        </p>
      </div>

      <div className="flex-1 px-6 py-4 overflow-y-auto space-y-4">
        <div className="border border-sand bg-bone/30 overflow-hidden">
          {labs.map((l, i) => (
            <div
              key={l.name}
              className={`px-3 py-1.5 text-[11.5px] ${
                i !== labs.length - 1 ? "border-b border-sand/60" : ""
              }`}
            >
              <div className="flex items-baseline gap-3">
                <div className="w-28 font-mono uppercase tracking-[0.1em] text-[10px] text-ink/75 shrink-0">
                  {l.name}
                </div>
                <div className="flex-1 font-mono text-ink/85">{l.value}</div>
                <span
                  className={`rounded px-1.5 py-0.5 text-[9.5px] font-mono uppercase tracking-wider ${flagStyle(
                    l.flag
                  )}`}
                >
                  {flagGlyph(l.flag)} {l.flag}
                </span>
              </div>
              {l.note && (
                <div className="pl-[7.5rem] text-[10px] text-ink/75 italic mt-0.5 leading-snug">
                  {l.note}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="border border-coral-200 bg-coral-100/40 overflow-hidden">
          <div className="px-3 py-2 bg-coral-100 border-b border-coral-200">
            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
              ⚠ Don't misread
            </span>
          </div>
          <div className="px-3 py-2 text-[11px] text-ink/85 leading-snug">
            Normal amylase / lipase <em>does not</em> exclude chronic
            pancreatitis. In advanced CP, acinar mass is depleted — enzymes are
            often normal or low even during flares. The call is clinical +
            imaging, not enzymatic.
          </div>
        </div>

        <div className="border border-sand bg-bone/30 px-3 py-2.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
            — Prior imaging
          </div>
          <div className="text-[11.5px] text-ink/85 leading-snug">
            USG abdomen · UGI endoscopy — renal stone identified (medically
            managed). <span className="text-coral-700">No CT · no MRCP.</span>{" "}
            Ductal morphology undefined.
          </div>
        </div>

        <div className="border border-teal-200 bg-teal-50 overflow-hidden">
          <div className="px-3 py-2 bg-teal-100/70 border-b border-teal-200">
            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700">
              + Next batch · already ordered
            </span>
          </div>
          <div className="px-3 py-2 text-[11px] text-ink/85 leading-snug">
            Urine Ca / Cr ratio · S. Ca / PO₄ · iPTH · Vit D · S. TG · INR ·
            routine haem + biochem.
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          ← Exam
        </button>
        <button className="flex-[1.4] bg-teal-700 text-paper text-sm py-3 font-medium">
          Formulation →
        </button>
      </div>
    </div>
  );
}
