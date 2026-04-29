import { Pill } from "../Pill";
import { StepNav, SectionFooter } from "./DemographicsReviewScreen";

export function HospitalCourseReviewScreen() {
  const days = [
    {
      day: "D 0 · 18-Apr",
      tag: "Admission",
      text: "Presented with 2 episodes of hematemesis (~500 ml total) and altered sensorium. BP 96/60, HR 108. Started on octreotide infusion + terlipressin + cefotaxime prophylaxis. Blood groups arranged.",
    },
    {
      day: "D 1 · 19-Apr",
      tag: "UGIE + EVL",
      text: "Upper GI endoscopy — large oesophageal varices, cherry-red spots. 4 bands applied. Stomach: mild PHG, no gastric varices. Started PPI infusion + albumin 20%.",
    },
    {
      day: "D 2 · 20-Apr",
      tag: "Stable",
      text: "No rebleed. Ascites tapped — 1.2 L (SAAG 1.4, neutrophil < 250). Encephalopathy improved on lactulose. Switched to oral carvedilol 3.125 mg BD.",
    },
    {
      day: "D 3 · 21-Apr",
      tag: "Discharge",
      text: "Stable vitals, tolerating orals, passing motion normally. Sensorium clear. Discharged on medications below with OPD f/u in 2 weeks.",
    },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={3} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 07 · review · hospital course
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Hospital course
          </h2>
          <div className="flex gap-1.5">
            <Pill tone="teal">Bullets</Pill>
            <Pill tone="bone">Prose ↗</Pill>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto">
        <div className="relative pl-7">
          <div className="absolute top-2 bottom-2 left-[7px] w-px bg-sand" />
          <div className="space-y-5">
            {days.map((d, i) => (
              <div key={d.day} className="relative">
                <div
                  className={`absolute -left-7 top-1.5 w-3.5 h-3.5 border-2 ${
                    i === days.length - 1
                      ? "bg-coral-500 border-coral-500"
                      : "bg-paper border-teal-700"
                  }`}
                />
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/80">
                    {d.day}
                  </span>
                  <span className="text-[10px] font-mono text-coral-700 uppercase tracking-wider">
                    · {d.tag}
                  </span>
                </div>
                <p className="text-[13px] text-ink/85 mt-1 leading-relaxed">
                  {d.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionFooter prev="Diagnosis" next="Investigations →" />
    </div>
  );
}
