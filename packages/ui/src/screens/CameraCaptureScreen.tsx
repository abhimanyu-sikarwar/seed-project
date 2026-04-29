import { Pill } from "../Pill";

export function CameraCaptureScreen() {
  return (
    <div className="h-full flex flex-col bg-ink text-paper">
      <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-paper/10">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-paper/50">
            // 02 · capture
          </div>
          <div className="text-sm font-medium mt-0.5">New case</div>
        </div>
        <div className="text-xs font-mono text-paper/70">3 / 5 photos</div>
      </div>

      <div className="flex-1 relative bg-ink flex items-center justify-center overflow-hidden">
        {/* Viewfinder overlay — corners */}
        <div className="absolute inset-6 border border-paper/20 rounded-lg" />
        <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-coral-400 rounded-tl-lg" />
        <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-coral-400 rounded-tr-lg" />
        <div className="absolute bottom-32 left-6 w-8 h-8 border-b-2 border-l-2 border-coral-400 rounded-bl-lg" />
        <div className="absolute bottom-32 right-6 w-8 h-8 border-b-2 border-r-2 border-coral-400 rounded-br-lg" />

        {/* Mock case-sheet texture — offset lines suggest handwriting */}
        <div className="absolute inset-10 bg-paper/5 rounded flex flex-col justify-center gap-2.5 px-8">
          {[
            "Patient: [handwritten]",
            "Age: 47  M  UHID: XXXXX",
            "Dx: Decompensated CLD",
            "H/o hematemesis x 2 days",
            "USG: Liver cirrhosis, ascites",
            "Started on octreotide +",
            "terlipressin, albumin 20%",
            "EVL done — 4 bands applied",
            "Day 3: stable, no rebleed",
            "D/C with carvedilol 3.125 bd",
            "F/U OPD 2 wks — LFT, INR",
          ].map((line, i) => (
            <div
              key={i}
              className="h-[1px] bg-paper/30 italic text-[10px] text-paper/30 font-mono tracking-wider"
              style={{ width: `${60 + ((i * 13) % 35)}%` }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Caption */}
        <div className="absolute bottom-28 left-1/2 -translate-x-1/2">
          <Pill tone="coral">Align sheet within corners</Pill>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-ink px-8 py-6 flex items-center justify-between">
        <div className="w-12 h-12 bg-paper/10 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <rect
              x="2"
              y="4"
              width="16"
              height="12"
              rx="2"
              stroke="currentColor"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <circle cx="10" cy="10" r="3" fill="currentColor" fillOpacity="0.7" />
          </svg>
        </div>

        <button className="w-16 h-16 bg-paper border-4 border-paper/30 flex items-center justify-center">
          <div className="w-12 h-12 bg-coral-500" />
        </button>

        <div className="w-12 h-12 bg-paper/10 flex items-center justify-center text-[10px] font-mono">
          ⚡
        </div>
      </div>

      <div className="bg-ink text-center pb-5 text-[10px] font-mono uppercase tracking-[0.2em] text-paper/40">
        Cancel ×    ·    Done · 3 photos →
      </div>
    </div>
  );
}
