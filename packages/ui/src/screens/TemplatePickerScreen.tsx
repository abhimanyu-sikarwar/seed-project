import { Pill } from "../Pill";

export function TemplatePickerScreen() {
  const templates = [
    {
      name: "Gastroenterology",
      tag: "Recommended",
      sections: [
        "Endoscopy findings",
        "Liver synthetic function",
        "Portal HTN complications",
        "Nutrition · albumin",
      ],
      active: true,
    },
    {
      name: "Generic discharge",
      tag: "Fallback",
      sections: [
        "Demographics",
        "Diagnosis",
        "Hospital course",
        "Meds · follow-up",
      ],
      active: false,
    },
    {
      name: "Hepatology — liver transplant",
      tag: "Specialised",
      sections: [
        "MELD / Child-Pugh",
        "Immunosuppression",
        "Rejection history",
        "Graft function",
      ],
      active: false,
    },
    {
      name: "GI ICU · post-op",
      tag: "Intensive",
      sections: [
        "Operative summary",
        "Ventilator course",
        "ICU drugs",
        "Line / drain care",
      ],
      active: false,
    },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 15 · template picker
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Choose a template
          </h2>
        </div>
        <Pill tone="bone">4 available</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-3">
        {templates.map((t) => (
          <div
            key={t.name}
            className={`border p-4 ${
              t.active
                ? "border-teal-700 bg-mint-100/60"
                : "border-sand bg-paper"
            }`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <div className="font-display text-lg text-ink leading-tight">
                  {t.name}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mt-1">
                  — {t.tag}
                </div>
              </div>
              <div
                className={`w-5 h-5 border-2 flex items-center justify-center ${
                  t.active
                    ? "border-teal-700 bg-teal-700"
                    : "border-sand bg-paper"
                }`}
              >
                {t.active && (
                  <div className="w-1.5 h-1.5 bg-paper" />
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {t.sections.map((s) => (
                <span
                  key={s}
                  className="rounded border border-sand bg-paper text-[10px] font-mono uppercase tracking-wider text-ink/80 px-1.5 py-0.5"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}

        <button className="w-full border border-dashed border-sand text-sm text-ink/75 py-3 font-mono uppercase tracking-wider">
          + Request custom template
        </button>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30">
        <button className="w-full bg-teal-700 text-paper text-sm py-3 font-medium">
          Apply · Gastroenterology →
        </button>
      </div>
    </div>
  );
}
