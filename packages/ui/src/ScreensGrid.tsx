import type { ComponentType } from "react";
import { TabletFrame } from "./TabletFrame";

export type ScreenEntry = {
  id: string;
  name: string;
  stage: string;
  purpose: string;
  time?: string;
  Component: ComponentType;
};

export function ScreensGrid({ screens }: { screens: ScreenEntry[] }) {
  return (
    <section className="mt-8 md:mt-12">
      <div className="flex items-baseline justify-between mb-12 md:mb-16 border-b border-sand pb-5">
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.3em] text-coral-500">
            // section · screens
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-ink mt-1 leading-none">
            The board
          </h2>
          <p className="text-base md:text-lg text-ink/70 mt-4 max-w-2xl leading-relaxed">
            Case Review first (00 → CR·Q) — the daily-rounds hero flow. Then the
            Discharge Summary module (01 → 22) — photo capture, AI extraction,
            sectioned review, PDF export. Sorted by journey stage within each.
          </p>
        </div>
        <div className="text-xs font-mono text-ink/50 uppercase tracking-[0.2em] text-right hidden md:block">
          <div>Case Review · 8</div>
          <div>Discharge · 22</div>
          <div className="mt-1">iPad mini · 744 × 1133</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 gap-y-24">
        {screens.map((s, i) => (
          <div
            key={s.id}
            className="animate-in"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <TabletFrame time={s.time}>
              <s.Component />
            </TabletFrame>

            <div className="mt-7 pl-1">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-mono text-sm text-coral-500 font-semibold">
                  {s.id}
                </span>
                <span className="font-display text-xl text-ink leading-tight">
                  {s.name}
                </span>
                <span className="ml-auto text-xs font-mono uppercase tracking-wider text-ink/50 bg-bone px-2.5 py-1 rounded-full">
                  {s.stage}
                </span>
              </div>
              <p className="text-sm text-ink/65 mt-2.5 leading-relaxed">
                {s.purpose}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
