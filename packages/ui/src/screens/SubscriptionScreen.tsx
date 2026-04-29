import { Pill } from "../Pill";

export function SubscriptionScreen() {
  const plans = [
    {
      name: "Trial",
      price: "Free",
      sub: "10 summaries · 14 days",
      active: false,
      trial: true,
    },
    {
      name: "Solo",
      price: "₹999",
      sub: "per month · unlimited summaries",
      active: true,
      trial: false,
      features: [
        "Unlimited case sheets",
        "Gastroenterology template + generic",
        "PDF + DOCX export",
        "WhatsApp + email share",
        "Priority AI tier (~20 s per case)",
      ],
    },
    {
      name: "Clinic",
      price: "₹3,499",
      sub: "per month · 5 doctors · shared templates",
      active: false,
      trial: false,
    },
  ];

  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand flex items-baseline justify-between">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
            // 22 · subscription
          </div>
          <h2 className="font-display text-2xl text-ink leading-tight mt-2">
            Upgrade to keep going
          </h2>
        </div>
        <Pill tone="coral">3 days left</Pill>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-3">
        <div className="bg-coral-100 border border-coral-200 p-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700 mb-1">
            Trial status
          </div>
          <div className="text-[12.5px] text-ink/85">
            You've used <strong>8 of 10</strong> free summaries. Trial ends
            24-Apr-2026.
          </div>
          <div className="mt-2 h-1.5 bg-paper overflow-hidden">
            <div className="h-full w-4/5 bg-coral-500" />
          </div>
        </div>

        {plans.slice(1).map((p) => (
          <div
            key={p.name}
            className={`border p-4 ${
              p.active
                ? "border-teal-700 bg-mint-100/50"
                : "border-sand bg-paper"
            }`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-xl text-ink">
                    {p.name}
                  </span>
                  {p.active && <Pill tone="mint">Most popular</Pill>}
                </div>
                <div className="font-display text-3xl text-ink mt-1 leading-none">
                  {p.price}
                </div>
                <div className="text-[11px] font-mono text-ink/75 mt-1">
                  {p.sub}
                </div>
              </div>
              <div
                className={`w-5 h-5 border-2 flex items-center justify-center shrink-0 ${
                  p.active
                    ? "border-teal-700 bg-teal-700"
                    : "border-sand bg-paper"
                }`}
              >
                {p.active && (
                  <div className="w-1.5 h-1.5 bg-paper" />
                )}
              </div>
            </div>
            {p.features && (
              <ul className="mt-3 space-y-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[12px]">
                    <span className="mt-1.5 w-1 h-1 bg-teal-700 shrink-0" />
                    <span className="text-ink/80">{f}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <div className="text-center text-[10.5px] font-mono text-ink/75 mt-2">
          UPI · cards · netbanking · 18% GST included
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30">
        <button className="w-full bg-teal-700 text-paper text-sm py-3 font-medium">
          Pay ₹999 · start Solo
        </button>
        <div className="text-center mt-2 text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
          Cancel anytime · 7-day refund
        </div>
      </div>
    </div>
  );
}
