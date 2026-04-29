import type { CSSProperties, ReactNode } from "react";

/**
 * iPad Mini portrait — wireframe target 744×1133.
 * Rendered at 480×730 intrinsic size and scaled down via CSS container queries
 * so it stays legible at any container width. On mobile the frame fills 100 %
 * of its parent (up to 480 px), maintaining the exact 480:730 aspect ratio.
 */
export function TabletFrame({
  children,
  time = "9:41",
}: {
  children: ReactNode;
  time?: string;
}) {
  return (
    <div
      className="mx-auto w-full max-w-[480px]"
      style={{ containerType: "inline-size" } as CSSProperties}
    >
      <div
        className="relative transition-transform duration-500 ease-out hover:-translate-y-1.5"
        style={{ aspectRatio: "480 / 730" }}
      >
        <div
          className="absolute top-0 left-0 rounded-[36px] bg-ink p-[10px] shadow-[0_28px_60px_-20px_rgba(15,59,58,0.35),0_8px_16px_-8px_rgba(15,59,58,0.18)]"
          style={{
            width: "480px",
            height: "730px",
            transform: "scale(min(1, 100cqi / 480px))",
            transformOrigin: "top left",
          }}
        >
          <div className="relative w-full h-full overflow-hidden rounded-[28px] bg-paper">
            {/* Front camera dot (iPad Mini has a small centred front camera on the short edge) */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 h-1.5 w-1.5 bg-ink/80" />

            {/* Status bar (iPadOS style) */}
            <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 pt-2 text-[10px] font-mono text-ink">
              <span>{time}</span>
              <div className="flex items-center gap-1.5">
                <Wifi />
                <Battery />
              </div>
            </div>

            {/* Content */}
            <div className="relative h-full pt-8">{children}</div>

            {/* Home indicator (iPadOS 15+) */}
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-1 w-36 bg-ink/35 z-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Wifi() {
  return (
    <svg width="13" height="9" viewBox="0 0 13 9" fill="currentColor">
      <path d="M6.5 9 L8.5 6.2 A2.5 2.5 0 0 0 4.5 6.2 Z" />
      <path
        d="M1 4.5 A7 7 0 0 1 12 4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="none"
      />
    </svg>
  );
}

function Battery() {
  return (
    <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
      <rect
        x="0.5"
        y="0.5"
        width="18"
        height="9"
        rx="2"
        stroke="currentColor"
        strokeOpacity="0.5"
      />
      <rect x="2" y="2" width="14" height="6" rx="1" fill="currentColor" />
      <rect
        x="19.5"
        y="3.5"
        width="2"
        height="3"
        rx="0.5"
        fill="currentColor"
        opacity="0.5"
      />
    </svg>
  );
}
