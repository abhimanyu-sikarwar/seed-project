import { Pill } from "../Pill";
import { StepNav } from "./DemographicsReviewScreen";

export function EditModeScreen() {
  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={5} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 14 · edit mode
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Edit · Procedures
          </h2>
        </div>
        <Pill tone="coral">Unsaved</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-3">
        <div className="border-2 border-teal-700 bg-paper p-3 relative">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-2">
            Upper GI Endoscopy + Variceal Band Ligation
          </div>
          <div className="space-y-1.5 text-[13px] text-ink leading-snug">
            {[
              {
                text: "Oesophageal varices Grade III, cherry-red spots at 32 cm",
                editing: false,
              },
              {
                text: "4 bands applied successfully · haemostasis achieved",
                editing: true,
              },
              {
                text: "Mild portal hypertensive gastropathy, no gastric varices",
                editing: false,
              },
            ].map((b, i) => (
              <div
                key={i}
                className={`flex items-start gap-2.5 px-2 py-1 rounded ${
                  b.editing ? "bg-mint-100" : ""
                }`}
              >
                <span className="mt-1.5 w-1 h-1 bg-teal-700 shrink-0" />
                <div className="flex-1">
                  {b.editing ? (
                    <span>
                      4 bands applied successfully · haemostasis{" "}
                      <span className="border-b-2 border-coral-500 pb-[1px]">
                        achieved
                      </span>
                      <span className="inline-block w-[1px] h-3.5 bg-coral-500 animate-pulse ml-0.5 translate-y-[2px]" />
                    </span>
                  ) : (
                    <span>{b.text}</span>
                  )}
                </div>
              </div>
            ))}

            <div className="pl-2 pt-1">
              <button className="text-[11px] font-mono uppercase tracking-wider text-ink/75">
                + Add bullet
              </button>
            </div>
          </div>

          <div className="absolute top-2 right-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-teal-700 bg-mint-100 px-1.5 py-0.5 rounded">
              editing
            </span>
          </div>
        </div>

        <div className="border border-sand bg-bone/20 p-3 opacity-70">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            Diagnostic abdominal paracentesis
          </div>
          <div className="text-[12px] text-ink/70">Tap to edit this procedure...</div>
        </div>

        <div className="bg-mint-100 border border-mint-200 p-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-1">
            Auto-save
          </div>
          <div className="text-[11.5px] text-ink/80">
            Edits save locally every 3 seconds. Synced when you tap <em>Done</em>.
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          Discard
        </button>
        <button className="flex-[1.6] bg-teal-700 text-paper text-sm py-3 font-medium">
          Done — save &amp; continue
        </button>
      </div>
    </div>
  );
}
