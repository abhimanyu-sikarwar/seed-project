import { Pill } from "../Pill";

export function ExportShareScreen() {
  const options = [
    { icon: "↓", label: "Save to Files", sub: "PDF · 212 KB · 2 pages" },
    { icon: "✂", label: "DOCX (editable)", sub: "Opens in Pages / Word" },
    { icon: "W", label: "WhatsApp", sub: "Share to patient / family group" },
    { icon: "✉", label: "Email", sub: "Attach & send via default mail app" },
    { icon: "⎙", label: "Print", sub: "AirPrint · nearby printers" },
    { icon: "⇱", label: "AirDrop", sub: "Nearby iPhone / Mac" },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 17 · export
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Export &amp; share
          </h2>
        </div>
        <Pill tone="mint">Signed</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-4">
        <div className="border border-sand bg-bone/30 p-3 flex items-center gap-3">
          <div className="w-12 h-16 rounded bg-paper border border-sand flex items-center justify-center text-[8px] font-mono text-ink/75 uppercase tracking-wider">
            PDF
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-ink">
              Kumar_R_discharge_2026-04-21.pdf
            </div>
            <div className="text-[11px] font-mono text-ink/75 mt-0.5">
              212 KB · 2 pages · A4 · signed PDF with QR
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {options.map((o) => (
            <button
              key={o.label}
              className="border border-sand bg-paper p-3 text-left hover:bg-bone/30 transition-colors"
            >
              <div className="w-9 h-9 bg-mint-100 border border-mint-200 flex items-center justify-center text-teal-700 font-display text-lg mb-2">
                {o.icon}
              </div>
              <div className="text-[13px] font-medium text-ink leading-tight">
                {o.label}
              </div>
              <div className="text-[10.5px] text-ink/75 mt-0.5 leading-snug">
                {o.sub}
              </div>
            </button>
          ))}
        </div>

        <div className="bg-coral-100 border border-coral-200 p-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700 mb-1">
            Patient consent
          </div>
          <div className="text-[11.5px] text-ink/85 leading-relaxed">
            Before sharing via WhatsApp, confirm the patient has signed
            consent for digital transmission of their discharge summary.
          </div>
          <div className="mt-2 flex items-center gap-2 text-[11px]">
            <div className="w-3.5 h-3.5 rounded border-2 border-teal-700 bg-teal-700 flex items-center justify-center shrink-0">
              <svg width="7" height="5" viewBox="0 0 8 6" fill="none">
                <path
                  d="M1 3L3 5L7 1"
                  stroke="#F5F1EA"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-ink/85">Consent obtained on paper</span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
        <span>Draft auto-archived</span>
        <span>New case +</span>
      </div>
    </div>
  );
}
