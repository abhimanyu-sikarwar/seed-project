import { Pill } from "../Pill";
import { StepNav, SectionFooter, ConfidenceDot } from "./DemographicsReviewScreen";

export function DiagnosisReviewScreen() {
  const primary = [
    ["Decompensated chronic liver disease (Child-Pugh C)", "high"],
    ["Variceal bleeding — hematemesis + melena", "high"],
  ] as const;

  const secondary = [
    ["Grade II ascites", "high"],
    ["Hepatic encephalopathy · West Haven Gr. II", "med"],
    ["Portal hypertension (splenomegaly on USG)", "high"],
    ["Alcoholic aetiology (on history)", "med"],
  ] as const;

  return (
    <div className="h-full flex flex-col bg-paper">
      <StepNav step={2} total={8} />

      <div className="px-6 pt-4 pb-3 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 06 · review · diagnosis
        </div>
        <div className="flex items-baseline justify-between mt-2">
          <h2 className="font-display text-2xl text-ink leading-tight">
            Admission diagnosis
          </h2>
          <Pill tone="bone">Bullets</Pill>
        </div>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-5">
        <DxBlock title="Primary" tone="coral" items={primary} />
        <DxBlock title="Secondary" tone="teal" items={secondary} />

        <div className="border border-sand bg-bone/30 px-3 py-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 mb-1">
            ICD-10 suggestions
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
            {["K70.3", "K76.6", "I85.0", "K72.90"].map((c) => (
              <span
                key={c}
                className="rounded border border-sand px-1.5 py-0.5 text-ink/70"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <SafetyCheck />
      </div>

      <SectionFooter prev="Demographics" next="Hospital course →" />
    </div>
  );
}

function SafetyCheck() {
  const missingProcedures = [
    {
      item: "Diagnostic ascitic tap with SAAG + cell count",
      why: "SBP not ruled out · standard in ascites + bleed",
    },
    {
      item: "Blood cultures prior to antibiotic",
      why: "Documentation for cefotaxime prophylaxis",
    },
  ];

  const expectedInvestigations = [
    { item: "Child-Pugh + MELD score", why: "Severity + transplant triage" },
    { item: "HBsAg · anti-HCV · HIV", why: "Aetiology workup" },
    { item: "AFP", why: "HCC screening in CLD" },
    { item: "Urinary Na (spot)", why: "Diuretic titration baseline" },
  ];

  const questionsToVerify = [
    "Quantified alcohol history — units/day × years?",
    "Previous UGI bleed — count, year of last?",
    "Vaccination status — Hep A, Hep B?",
    "Transplant candidacy discussion — done with patient + family?",
    "Home support — daily weight, salt restriction, 1 L fluid cap?",
  ];

  const safeDischargeGates = [
    { item: "Vitals stable > 24 h", checked: true },
    { item: "Tolerating orals", checked: true },
    { item: "Sensorium clear (MMSE / orientation)", checked: true },
    { item: "Rebleed-free > 48 h", checked: true },
    { item: "Follow-up appointment booked (not just dated)", checked: false },
    { item: "Emergency plan confirmed with family", checked: false },
  ];

  return (
    <div className="border border-coral-200 bg-coral-100/40 overflow-hidden">
      <div className="px-3 py-2.5 bg-coral-100 border-b border-coral-200 flex items-baseline justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
            ⚠ Safety check · AI cross-reference
          </span>
        </div>
        <span className="text-[10px] font-mono text-coral-700">
          11 items
        </span>
      </div>

      <div className="px-3 py-2 text-[11px] text-ink/75 leading-snug border-b border-coral-200/60">
        Standard-of-care cross-check against{" "}
        <em className="text-coral-700">
          Variceal bleeding + decompensated CLD (Child-Pugh C)
        </em>
        . Review each; the AI is suggesting, not asserting.
      </div>

      <Group label="Missing procedures — did you skip?" count={missingProcedures.length} tone="coral">
        {missingProcedures.map((m) => (
          <Row key={m.item} item={m.item} why={m.why} />
        ))}
      </Group>

      <Group label="Expected but not documented" count={expectedInvestigations.length} tone="amber">
        {expectedInvestigations.map((m) => (
          <Row key={m.item} item={m.item} why={m.why} />
        ))}
      </Group>

      <Group label="Ask before discharge" count={questionsToVerify.length} tone="teal">
        {questionsToVerify.map((q) => (
          <Row key={q} item={q} />
        ))}
      </Group>

      <Group label="Safe-discharge gates" count={safeDischargeGates.length} tone="mint">
        {safeDischargeGates.map((g) => (
          <CheckRow key={g.item} item={g.item} checked={g.checked} />
        ))}
      </Group>

      <div className="px-3 py-2 bg-coral-100/60 border-t border-coral-200 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em]">
        <span className="text-coral-700">2 gates unticked</span>
        <span className="text-ink/75">Dismiss · Fix in source →</span>
      </div>
    </div>
  );
}

function Group({
  label,
  count,
  tone,
  children,
}: {
  label: string;
  count: number;
  tone: "coral" | "amber" | "teal" | "mint";
  children: React.ReactNode;
}) {
  const dot =
    tone === "coral"
      ? "bg-coral-500"
      : tone === "amber"
        ? "bg-sage-400"
        : tone === "teal"
          ? "bg-teal-700"
          : "bg-mint-300";
  return (
    <div className="border-b border-coral-200/60 last:border-b-0">
      <div className="px-3 pt-2.5 pb-1 flex items-baseline gap-2">
        <span className={`w-1.5 h-1.5 ${dot}`} />
        <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/70">
          {label}
        </span>
        <span className="ml-auto text-[10px] font-mono text-ink/75">[{count}]</span>
      </div>
      <ul className="px-3 pb-2.5">{children}</ul>
    </div>
  );
}

function Row({ item, why }: { item: string; why?: string }) {
  return (
    <li className="flex items-start gap-2 py-1">
      <span className="mt-1.5 w-1 h-1 bg-ink/30 shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-[12px] text-ink/90 leading-snug">{item}</div>
        {why && (
          <div className="text-[10.5px] text-ink/75 mt-0.5 italic leading-snug">
            {why}
          </div>
        )}
      </div>
    </li>
  );
}

function CheckRow({ item, checked }: { item: string; checked: boolean }) {
  return (
    <li className="flex items-center gap-2 py-1">
      <div
        className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 ${
          checked ? "border-teal-700 bg-teal-700" : "border-coral-400 bg-paper"
        }`}
      >
        {checked && (
          <svg width="7" height="5" viewBox="0 0 8 6" fill="none">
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
        className={`text-[12px] leading-snug ${
          checked ? "text-ink/70" : "text-ink/95 font-medium"
        }`}
      >
        {item}
      </span>
    </li>
  );
}

function DxBlock({
  title,
  tone,
  items,
}: {
  title: string;
  tone: "coral" | "teal";
  items: readonly (readonly [string, "high" | "med" | "low"])[];
}) {
  return (
    <div>
      <div
        className={`text-[10px] font-mono uppercase tracking-[0.15em] mb-2 ${
          tone === "coral" ? "text-coral-700" : "text-teal-700"
        }`}
      >
        — {title}
      </div>
      <ul className="space-y-2">
        {items.map(([text, conf]) => (
          <li
            key={text}
            className="flex items-start gap-3 pb-2 border-b border-sand/70"
          >
            <span
              className={`mt-1.5 w-1.5 h-1.5 shrink-0 ${
                tone === "coral" ? "bg-coral-500" : "bg-teal-700"
              }`}
            />
            <span className="flex-1 text-sm text-ink leading-snug">{text}</span>
            <ConfidenceDot level={conf} />
          </li>
        ))}
      </ul>
    </div>
  );
}
