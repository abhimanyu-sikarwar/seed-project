import { Pill } from "../Pill";

export function ErrorBlurScreen() {
  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 20 · error · poor photo quality
        </div>
        <h2 className="font-display text-2xl text-ink leading-tight mt-2">
          Can't read this sheet
        </h2>
      </div>

      <div className="flex-1 px-6 py-6 flex flex-col">
        <div className="relative mx-auto w-44 h-56 border border-coral-200 bg-bone overflow-hidden">
          <div className="absolute inset-2 flex flex-col gap-1 justify-center">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="h-[2px] bg-ink/25 blur-[1.5px]"
                style={{ width: `${55 + ((i * 17) % 40)}%` }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-coral-500/15 flex items-center justify-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700 bg-paper px-2 py-1 border border-coral-200">
              Blur · #04
            </span>
          </div>
        </div>

        <div className="mt-6 bg-coral-100 border border-coral-200 p-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700 mb-2">
            Why this photo failed
          </div>
          <ul className="space-y-1.5 text-[12.5px] text-ink/85 leading-snug">
            <li>• Motion blur on bottom half — likely hand shake at capture</li>
            <li>• Shadow across page — move closer to window or use flash</li>
            <li>• Ink faded on 3 lines — re-capture from a flatter angle</li>
          </ul>
        </div>

        <div className="mt-4 border border-sand bg-bone/30 p-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-1">
            Tips for reliable capture
          </div>
          <ul className="space-y-0.5 text-[11.5px] text-ink/75 leading-snug">
            <li>• Sheet flat on a plain surface (not bed / lap)</li>
            <li>• Camera directly above, corners inside viewfinder</li>
            <li>• Fill the frame — no more than 2 cm margin</li>
            <li>• Turn flash on if the room is dim</li>
          </ul>
        </div>

        <div className="mt-4">
          <Pill tone="bone">Extraction paused · 4 of 5 photos ok</Pill>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          Skip this photo
        </button>
        <button className="flex-[1.4] bg-coral-700 text-paper text-sm py-3 font-medium hover:bg-coral-800">
          Re-capture photo
        </button>
      </div>
    </div>
  );
}
