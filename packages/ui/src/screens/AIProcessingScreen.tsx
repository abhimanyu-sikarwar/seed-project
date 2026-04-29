import { Pill } from "../Pill";

export function AIProcessingScreen() {
  const steps = [
    { label: "Upload", status: "done" },
    { label: "Enhance + de-skew", status: "done" },
    { label: "Vision extract", status: "active" },
    { label: "Structure sections", status: "pending" },
    { label: "Draft summary", status: "pending" },
  ] as const;

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 04 · processing
        </div>
        <h2 className="font-display text-2xl text-ink mt-2 leading-tight">
          Reading your case sheet
        </h2>
        <p className="text-xs text-ink/80 mt-2 leading-relaxed">
          3 photos · extracting demographics, diagnosis, procedures, meds, labs
          and hospital course.
        </p>
      </div>

      <div className="flex-1 px-6 py-8 flex flex-col items-center justify-center">
        {/* Spinner — concentric rings */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-sand" />
          <div
            className="absolute inset-0 border-2 border-transparent border-t-teal-700 animate-spin"
            style={{ animationDuration: "2.4s" }}
          />
          <div className="text-center">
            <div className="font-display text-4xl text-ink leading-none">47%</div>
            <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-ink/75 mt-2">
              ETA 20 s
            </div>
          </div>
        </div>

        <div className="mt-10 w-full space-y-2.5">
          {steps.map((s) => (
            <div key={s.label} className="flex items-center gap-3 text-sm">
              <div
                className={`w-4 h-4 flex items-center justify-center shrink-0 ${
                  s.status === "done"
                    ? "bg-teal-700"
                    : s.status === "active"
                      ? "bg-coral-500"
                      : "bg-sand"
                }`}
              >
                {s.status === "done" && (
                  <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                    <path
                      d="M1 3L3 5L7 1"
                      stroke="#F5F1EA"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <span
                className={
                  s.status === "active"
                    ? "text-ink font-medium"
                    : s.status === "done"
                      ? "text-ink/70"
                      : "text-ink/75"
                }
              >
                {s.label}
              </span>
              {s.status === "active" && (
                <span className="ml-auto flex gap-1 text-coral-700">
                  <span className="typing-dot">●</span>
                  <span className="typing-dot">●</span>
                  <span className="typing-dot">●</span>
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Pill tone="mint">Zero-data-retention · Anthropic</Pill>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center justify-between">
        <button className="text-xs font-mono uppercase tracking-[0.15em] text-ink/75">
          ← Cancel
        </button>
        <div className="text-[10px] font-mono text-ink/75">
          Images held in memory · never stored
        </div>
      </div>
    </div>
  );
}
