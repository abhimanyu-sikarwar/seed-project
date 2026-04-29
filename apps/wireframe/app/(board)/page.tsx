import { ScreensGrid } from "@seed-project/ui";
import { screens } from "../screens-data";

export default function BoardPage() {
  return (
    <>
      <section className="mt-6 mb-10">
        <div className="text-xs font-mono uppercase tracking-[0.3em] text-coral-500">
          // seed-project · wireframe board · v0.2
        </div>
        <h1 className="font-display text-6xl md:text-7xl xl:text-8xl text-ink mt-4 leading-[0.95] max-w-5xl">
          A rounds companion for the{" "}
          <em className="italic text-coral-500">handwritten-case-sheet</em>{" "}
          era.
        </h1>
        <p className="mt-6 max-w-2xl text-base md:text-lg text-ink/70 leading-relaxed">
          Doctor photographs progress notes on iPad Mini. AI rebuilds the case —
          history, examination, investigations, formulation — in the voice of a
          chosen teacher. Two modules share the same scanner: <em>Case Review</em>{" "}
          for daily rounds, and <em>Discharge Summary</em> for the day the
          patient goes home. No image persistence, zero-data-retention at the AI
          layer, India DPDP posture from day 1.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em]">
          <span className="bg-coral-700 text-paper px-3 py-1">
            Case Review · 8 screens
          </span>
          <span className="bg-teal-700 text-paper px-3 py-1">
            Discharge · 22 screens
          </span>
          <span className="bg-coral-100 text-coral-800 border border-coral-200 px-3 py-1">
            iPad mini · 744 × 1133
          </span>
          <span className="bg-mint-200 text-teal-700 px-3 py-1">
            Gastroenterology · v1
          </span>
          <span className="bg-bone text-ink/70 px-3 py-1">
            Next.js 16 · Tailwind 3 · Cabinet Grotesk
          </span>
        </div>
      </section>

      <ScreensGrid screens={screens} />
    </>
  );
}
