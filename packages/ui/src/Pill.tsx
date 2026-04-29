import { ReactNode } from "react";

type Tone = "teal" | "coral" | "mint" | "bone" | "sage";

const toneStyles: Record<Tone, string> = {
  teal: "bg-teal-700 text-paper",
  coral: "bg-coral-100 text-coral-800 border border-coral-200",
  mint: "bg-mint-200 text-teal-700",
  bone: "bg-bone text-ink/70",
  sage: "bg-sage-200 text-teal-700",
};

export function Pill({
  tone = "bone",
  children,
  className = "",
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.15em] ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
