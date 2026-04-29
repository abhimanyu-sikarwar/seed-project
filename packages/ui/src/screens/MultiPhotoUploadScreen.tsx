import { Pill } from "../Pill";

export function MultiPhotoUploadScreen() {
  const photos = [
    { label: "Admission sheet", size: "2.1 MB", state: "ok" },
    { label: "Rounds · Day 2", size: "1.9 MB", state: "ok" },
    { label: "USG report", size: "2.8 MB", state: "ok" },
    { label: "Medication chart", size: "1.5 MB", state: "blur" },
    { label: "Biopsy (AP)", size: "2.4 MB", state: "ok" },
  ] as const;

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 03 · upload
          </div>
          <h2 className="font-display text-2xl text-ink mt-2 leading-tight">
            Review photos before extraction
          </h2>
        </div>
        <Pill className="whitespace-nowrap" tone="mint">5 / 5 photos</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-3">
        {photos.map((p, i) => (
          <div
            key={p.label}
            className="border border-sand bg-paper p-3 flex items-center gap-3"
          >
            <div className="w-16 h-20 rounded-lg bg-bone border border-sand relative overflow-hidden shrink-0">
              <div className="absolute inset-1 flex flex-col gap-0.5 p-1">
                {Array.from({ length: 6 }).map((_, j) => (
                  <div
                    key={j}
                    className="h-[1.5px] bg-ink/20"
                    style={{ width: `${50 + ((j * 13) % 45)}%` }}
                  />
                ))}
              </div>
              {p.state === "blur" && (
                <div className="absolute inset-0 bg-coral-500/15 flex items-center justify-center">
                  <span className="text-[8px] font-mono uppercase tracking-wider text-coral-700">
                    blur
                  </span>
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="text-sm text-ink font-medium">{p.label}</div>
              <div className="text-[11px] font-mono text-ink/75 mt-0.5">
                #{String(i + 1).padStart(2, "0")} · {p.size} · JPEG
              </div>
              {p.state === "blur" && (
                <div className="text-[11px] text-coral-700 mt-1">
                  Recommend re-capture — likely unreadable
                </div>
              )}
            </div>
            <div className="flex flex-col gap-1 text-[10px] font-mono uppercase tracking-wider text-ink/75">
              <button className="hover:text-ink">Retake</button>
              <button className="hover:text-coral-700">Remove</button>
            </div>
          </div>
        ))}

        <button className="w-full border border-dashed border-sand text-sm text-ink/80 py-4 font-mono uppercase tracking-wider">
          + Add another photo
        </button>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          ← Back
        </button>
        <button className="flex-[2] bg-teal-700 text-paper text-sm py-3 font-medium">
          Extract 4 sheets · ~45s
        </button>
      </div>
    </div>
  );
}
