import { Pill } from "../Pill";

export function HomeHubScreen() {
  const today = [
    {
      bed: "B-5",
      name: "Patient J.",
      age: "25 / M",
      line: "Recurrent epigastric pain · 13y · HbA1c 9.1%",
      tag: "review",
    },
    {
      bed: "B-7",
      name: "Patient S.",
      age: "52 / F",
      line: "Post-ERCP · D1 · watch for PEP",
      tag: "rounds",
    },
    {
      bed: "ICU-4",
      name: "Patient K.",
      age: "47 / M",
      line: "Variceal bleed · stable > 48h · discharge plan",
      tag: "discharge",
    },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
              // 00 · today
            </div>
            <h1 className="font-display text-4xl text-ink mt-2 leading-[1.05]">
              m<em className="italic text-coral-600">charge</em>
            </h1>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
              21 Apr · Tue
            </div>
            <div className="text-[11px] text-ink/70 mt-0.5">
              Dr. [You] · Gastro unit
            </div>
          </div>
        </div>
        <p className="text-[11px] text-ink/80 mt-3 leading-relaxed">
          Rounds in 18 min. 3 cases tagged for review.
        </p>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-5">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Do now
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button className="bg-teal-700 text-paper px-3 py-3 text-left">
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-paper/70">
                Primary
              </div>
              <div className="text-sm font-medium mt-1 leading-snug">
                Refine a case
              </div>
              <div className="text-[10.5px] text-paper/70 mt-0.5 leading-snug">
                History → formulation → plan
              </div>
            </button>
            <button className="border border-sand bg-bone/40 px-3 py-3 text-left">
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
                Ward
              </div>
              <div className="text-sm font-medium mt-1 leading-snug text-ink">
                Quick question
              </div>
              <div className="text-[10.5px] text-ink/80 mt-0.5 leading-snug">
                One score, one protocol
              </div>
            </button>
            <button className="border border-sand bg-bone/40 px-3 py-3 text-left">
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700">
                Discharge
              </div>
              <div className="text-sm font-medium mt-1 leading-snug text-ink">
                Summary draft
              </div>
              <div className="text-[10.5px] text-ink/80 mt-0.5 leading-snug">
                From case sheet photo
              </div>
            </button>
            <button className="border border-sand bg-bone/40 px-3 py-3 text-left">
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/80">
                Recent
              </div>
              <div className="text-sm font-medium mt-1 leading-snug text-ink">
                Open drafts
              </div>
              <div className="text-[10.5px] text-ink/80 mt-0.5 leading-snug">
                3 in progress
              </div>
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
              — Rounds · GEM-B · 3 cases
            </div>
            <button className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
              Sort ▾
            </button>
          </div>
          <div className="border border-sand divide-y divide-sand/70 overflow-hidden bg-paper">
            {today.map((p) => (
              <div key={p.bed} className="flex items-start gap-3 px-3 py-2.5">
                <div className="w-10 shrink-0 text-[10px] font-mono uppercase tracking-[0.1em] text-ink/75 pt-0.5">
                  {p.bed}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[13px] text-ink font-medium">
                      {p.name}
                    </span>
                    <span className="text-[10px] font-mono text-ink/75">
                      {p.age}
                    </span>
                  </div>
                  <div className="text-[11px] text-ink/80 leading-snug mt-0.5">
                    {p.line}
                  </div>
                </div>
                <div className="shrink-0">
                  {p.tag === "review" && <Pill tone="coral">Review</Pill>}
                  {p.tag === "rounds" && <Pill tone="mint">Watch</Pill>}
                  {p.tag === "discharge" && <Pill tone="teal">Discharge</Pill>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-sand bg-bone/30 px-3 py-2.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
            — Teaching style · active
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[12.5px] text-ink font-medium">
              HPB teacher
            </span>
            <span className="text-[10px] font-mono text-coral-700 ml-auto">
              Change →
            </span>
          </div>
          <div className="text-[10.5px] text-ink/75 italic mt-0.5 leading-snug">
            HPB focus · large-duct CP · asks what's missing before asserting.
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          Settings
        </button>
        <button className="flex-[1.4] bg-coral-700 text-paper text-sm py-3 font-medium hover:bg-coral-800">
          + New case review →
        </button>
      </div>
    </div>
  );
}
