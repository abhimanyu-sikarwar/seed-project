import { Pill } from "../Pill";

export function RecentDraftsScreen() {
  const drafts = [
    {
      pt: "Ramesh Kumar",
      dx: "Decompensated CLD · variceal bleed",
      date: "Today · 11:24",
      status: "exported",
    },
    {
      pt: "Anita Verma",
      dx: "Crohn's · ileocolonic stricture",
      date: "Today · 09:03",
      status: "draft",
    },
    {
      pt: "Shyam Lal",
      dx: "Acute pancreatitis · gallstone",
      date: "Yesterday · 17:40",
      status: "exported",
    },
    {
      pt: "Meera Singh",
      dx: "Post-ERCP cholangitis",
      date: "Yesterday · 14:20",
      status: "exported",
    },
    {
      pt: "Imran Ansari",
      dx: "HCC · tumour board review",
      date: "19-Apr · 10:05",
      status: "draft",
    },
    {
      pt: "[Unnamed]",
      dx: "Extraction failed — retry",
      date: "18-Apr · 22:17",
      status: "error",
    },
  ] as const;

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
              // 18 · drafts
            </div>
            <h2 className="font-display text-2xl text-ink leading-tight mt-2">
              Recent drafts
            </h2>
          </div>
          <button className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink/75">
            Filter ▾
          </button>
        </div>
        <div className="flex gap-1.5 mt-3">
          <Pill tone="teal">All · 14</Pill>
          <Pill tone="bone">Draft · 3</Pill>
          <Pill tone="coral">Error · 1</Pill>
        </div>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto">
        <div className="divide-y divide-sand/70">
          {drafts.map((d, i) => (
            <div key={i} className="py-3 flex items-baseline gap-3">
              <div className="w-8 h-8 bg-bone border border-sand flex items-center justify-center text-[11px] font-mono text-ink/80 shrink-0">
                {d.pt.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm text-ink font-medium">{d.pt}</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink/75 shrink-0">
                    {d.date}
                  </span>
                </div>
                <div className="text-[12px] text-ink/80 mt-0.5 leading-snug truncate">
                  {d.dx}
                </div>
              </div>
              <div>
                {d.status === "exported" && <Pill tone="mint">Exported</Pill>}
                {d.status === "draft" && <Pill tone="bone">Draft</Pill>}
                {d.status === "error" && <Pill tone="coral">Error</Pill>}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 border border-sand bg-bone/30 px-3 py-3 text-center">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
            Retention
          </div>
          <div className="text-[12px] text-ink/80 leading-snug">
            Drafts auto-delete 30 days after export. Exported PDFs remain
            available for 7 years via audit download.
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30">
        <button className="w-full bg-coral-700 text-paper text-sm py-3 font-medium hover:bg-coral-800">
          + New case
        </button>
      </div>
    </div>
  );
}
