import { Pill } from "../Pill";
import { StepNav, SectionFooter } from "./DemographicsReviewScreen";

export function FollowUpReviewScreen() {
  const visits = [
    {
      when: "2 weeks",
      where: "Gastro OPD · Rm 204 · Tue/Thu 10–1",
      tests: ["CBC", "LFT", "INR", "Serum Na/K", "Creatinine"],
      purpose:
        "Check rebleed status, diuretic tolerance, electrolyte balance. Adjust carvedilol to HR 55–60.",
    },
    {
      when: "6 weeks",
      where: "Gastro endoscopy suite",
      tests: ["Repeat UGIE", "Band review"],
      purpose: "Second session of EVL if residual varices > Grade II.",
    },
    {
      when: "3 months",
      where: "Gastro OPD",
      tests: ["LFT", "INR", "USG abdomen", "AFP"],
      purpose:
        "HCC surveillance · reassess Child-Pugh and consider transplant referral if decompensated.",
    },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={7} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 11 · review · follow-up
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Follow-up
          </h2>
        </div>
        <Pill tone="bone">3 visits</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-3">
        {visits.map((v) => (
          <div key={v.when} className="border border-sand bg-paper p-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-2xl text-coral-700 leading-none">
                {v.when}
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-ink/75">
                {v.where}
              </span>
            </div>
            <p className="text-[12.5px] text-ink/85 mt-2 leading-relaxed">
              {v.purpose}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {v.tests.map((t) => (
                <span
                  key={t}
                  className="rounded border border-sand text-[10px] font-mono uppercase tracking-wider text-ink/80 px-1.5 py-0.5"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-mint-100 border border-mint-200 p-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-1">
            Contact for emergencies
          </div>
          <div className="text-[12.5px] text-ink/85">
            Gastro 24h emergency: [your unit helpline]
          </div>
        </div>
      </div>

      <SectionFooter prev="Medications" next="Red flags →" />
    </div>
  );
}
