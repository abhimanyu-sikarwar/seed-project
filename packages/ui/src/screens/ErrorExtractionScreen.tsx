import { Pill } from "../Pill";

export function ErrorExtractionScreen() {
  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 21 · error · extraction failed
        </div>
        <h2 className="font-display text-2xl text-ink leading-tight mt-2">
          Extraction didn't complete
        </h2>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto flex flex-col">
        <div className="mx-auto w-36 h-36 border-2 border-coral-200 bg-coral-100/50 flex items-center justify-center">
          <div className="font-display text-5xl text-coral-600">!</div>
        </div>

        <div className="text-center mt-5">
          <Pill tone="coral">Error · AI_TIMEOUT</Pill>
        </div>

        <p className="text-center text-[13px] text-ink/75 mt-4 leading-relaxed max-w-xs mx-auto">
          The vision model took too long to respond. Your photos are still in
          memory — we can retry without re-uploading.
        </p>

        <div className="mt-5 border border-sand bg-bone/30 p-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-2">
            — Diagnostic details
          </div>
          <div className="font-mono text-[11px] text-ink/70 space-y-0.5">
            <div>
              <span className="text-ink/75">ts</span> 11:24:08.234
            </div>
            <div>
              <span className="text-ink/75">req</span> c9e8a2f1-74b2
            </div>
            <div>
              <span className="text-ink/75">model</span> claude-sonnet-4-6
            </div>
            <div>
              <span className="text-ink/75">latency</span> 60 120 ms → timeout
            </div>
            <div>
              <span className="text-ink/75">images</span> 5 · 11.4 MB total
            </div>
          </div>
        </div>

        <div className="mt-4 bg-mint-100 border border-mint-200 p-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-1">
            No data lost
          </div>
          <div className="text-[11.5px] text-ink/85 leading-snug">
            Photos stay in device memory until you tap <em>Cancel</em>. No
            partial result has been saved server-side.
          </div>
        </div>

        <div className="mt-4 flex gap-2 text-[11px] font-mono uppercase tracking-[0.15em] text-ink/75">
          <a className="underline">Copy error ID</a>
          <span>·</span>
          <a className="underline">Report to support</a>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center gap-3">
        <button className="flex-1 border border-sand text-sm py-3 text-ink/70">
          Cancel
        </button>
        <button className="flex-1 border border-sand text-sm py-3 text-ink/80">
          Manual entry
        </button>
        <button className="flex-1 bg-teal-700 text-paper text-sm py-3 font-medium">
          Retry
        </button>
      </div>
    </div>
  );
}
