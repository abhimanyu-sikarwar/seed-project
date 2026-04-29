import Link from "next/link";

export default function SitemapPage() {
  return (
    <>
      <section className="mt-6 mb-12">
        <div className="flex items-baseline gap-4 flex-wrap">
          <div className="text-xs font-mono uppercase tracking-[0.3em] text-coral-500">
            // seed-project · sitemap + flow · v0.2
          </div>
          <Link
            href="/"
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink/50 hover:text-coral-500"
          >
            ← Screens
          </Link>
        </div>
        <h1 className="font-display text-6xl md:text-7xl xl:text-8xl text-ink mt-4 leading-[0.95] max-w-5xl">
          How the thirty{" "}
          <em className="italic text-coral-500">screens</em> connect.
        </h1>
        <p className="mt-6 max-w-2xl text-base md:text-lg text-ink/70 leading-relaxed">
          One hub, two modules, one shared scanner. The Case Review flow is the
          daily-rounds hero. Discharge Summary sits behind it for the day the
          patient goes home. Camera, Processing, design tokens, and DPDP
          posture are shared.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em]">
          <span className="bg-coral-500 text-paper px-3 py-1">
            1 hub
          </span>
          <span className="bg-mint-200 text-teal-700 px-3 py-1">
            Case Review · 7
          </span>
          <span className="bg-bone text-ink/70 px-3 py-1">
            Discharge · 22
          </span>
          <span className="bg-teal-700 text-paper px-3 py-1">
            2 shared primitives
          </span>
        </div>
      </section>

      <Sitemap />
      <CaseReviewFlow />
      <DischargeFlow />
      <SharedPrimitives />
      <HubTileMap />
    </>
  );
}

/* =========================================================================
   SITEMAP — tree of modules and screens
========================================================================= */

function Sitemap() {
  return (
    <section className="mb-24">
      <SectionHeader
        eyebrow="§ 01 · Sitemap"
        title="The tree"
        blurb="seed-project — one hub (coral), two modules (mint + bone). Every flow begins at 00 Today."
      />

      <div className="mt-10 flex flex-col items-center">
        <RootCard label="seed-project" sub="iPad Mini · 744 × 1133" />
        <Trunk />
        <HubCard id="00" name="Today · Home" />
        <BranchJoin />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
          <ModuleColumn
            tone="mint"
            title="Case Review"
            eyebrow="daily-rounds hero · 7 screens"
            screens={[
              { id: "CR·A", name: "Teaching Style" },
              { id: "CR·1", name: "History reconstructed" },
              { id: "CR·2", name: "Examination" },
              { id: "CR·3", name: "Investigations read-out" },
              { id: "CR·4", name: "Formulation + gaps" },
              { id: "CR·5", name: "Refined dx + plan" },
              { id: "CR·Q", name: "Ward questions" },
            ]}
          />

          <ModuleColumn
            tone="bone"
            title="Discharge Summary"
            eyebrow="end-of-admission · 22 screens"
            groups={[
              {
                label: "Setup",
                screens: [
                  { id: "01", name: "Onboarding" },
                  { id: "19", name: "Settings" },
                  { id: "22", name: "Subscription" },
                ],
              },
              {
                label: "Capture + extract",
                screens: [
                  { id: "02", name: "Camera Capture" },
                  { id: "03", name: "Multi-photo Upload" },
                  { id: "04", name: "AI Processing" },
                ],
              },
              {
                label: "Review · 8 sections",
                screens: [
                  { id: "05", name: "Demographics" },
                  { id: "06", name: "Diagnosis" },
                  { id: "07", name: "Hospital Course" },
                  { id: "08", name: "Investigations" },
                  { id: "09", name: "Procedures" },
                  { id: "10", name: "Medications" },
                  { id: "11", name: "Follow-up" },
                  { id: "12", name: "Red flags + Instructions" },
                ],
              },
              {
                label: "Edit states",
                screens: [
                  { id: "13", name: "Bullet ↔ Prose" },
                  { id: "14", name: "Edit Mode" },
                  { id: "15", name: "Template Picker" },
                ],
              },
              {
                label: "Export",
                screens: [
                  { id: "16", name: "PDF Preview" },
                  { id: "17", name: "Export & Share" },
                  { id: "18", name: "Recent Drafts" },
                ],
              },
              {
                label: "Error",
                screens: [
                  { id: "20", name: "Poor photo" },
                  { id: "21", name: "Extraction failed" },
                ],
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function RootCard({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="bg-ink text-paper px-6 py-3 text-center shadow-[0_8px_24px_-8px_rgba(15,59,58,0.35)]">
      <div className="font-display text-xl leading-none">{label}</div>
      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-paper/60 mt-1">
        {sub}
      </div>
    </div>
  );
}

function HubCard({ id, name }: { id: string; name: string }) {
  return (
    <div className="bg-coral-500 text-paper px-5 py-2.5 text-center">
      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-paper/70">
        {id} · HUB
      </div>
      <div className="font-display text-lg leading-tight mt-0.5">{name}</div>
    </div>
  );
}

function Trunk() {
  return <div className="w-px h-6 bg-ink/30" />;
}

function BranchJoin() {
  return (
    <div className="relative w-full max-w-[760px] h-8">
      <div className="absolute left-1/2 top-0 w-px h-4 bg-ink/30 -translate-x-1/2" />
      <div className="absolute left-[18%] right-[18%] top-4 h-px bg-ink/30" />
      <div className="absolute left-[18%] top-4 w-px h-4 bg-ink/30" />
      <div className="absolute right-[18%] top-4 w-px h-4 bg-ink/30" />
    </div>
  );
}

type Screen = { id: string; name: string };
type Group = { label: string; screens: Screen[] };

function ModuleColumn({
  tone,
  title,
  eyebrow,
  screens,
  groups,
}: {
  tone: "mint" | "bone";
  title: string;
  eyebrow: string;
  screens?: Screen[];
  groups?: Group[];
}) {
  const headerBg = tone === "mint" ? "bg-mint-200" : "bg-bone";
  const headerFg = tone === "mint" ? "text-teal-700" : "text-ink/75";
  const border = tone === "mint" ? "border-mint-300" : "border-sand";

  return (
    <div
      className={`border ${border} bg-paper overflow-hidden`}
    >
      <div className={`${headerBg} px-4 py-3 border-b ${border}`}>
        <div
          className={`text-[10px] font-mono uppercase tracking-[0.2em] ${headerFg}`}
        >
          {eyebrow}
        </div>
        <div className="font-display text-xl text-ink mt-0.5">{title}</div>
      </div>

      <div className="p-4 space-y-4">
        {screens?.map((s) => <ScreenPill key={s.id} tone={tone} {...s} />)}

        {groups?.map((g) => (
          <div key={g.label}>
            <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-ink/50 mb-1.5">
              — {g.label}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {g.screens.map((s) => (
                <ScreenPill key={s.id} tone={tone} {...s} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenPill({
  id,
  name,
  tone,
}: {
  id: string;
  name: string;
  tone: "mint" | "bone" | "coral";
}) {
  const bg =
    tone === "mint"
      ? "bg-mint-100 border-mint-200"
      : tone === "coral"
        ? "bg-coral-100 border-coral-200"
        : "bg-bone/60 border-sand";

  return (
    <div
      className={`rounded-lg border ${bg} px-2.5 py-1.5 flex items-baseline gap-2`}
    >
      <span className="text-[10px] font-mono text-coral-500 font-semibold shrink-0">
        {id}
      </span>
      <span className="text-[12px] text-ink leading-tight">{name}</span>
    </div>
  );
}

/* =========================================================================
   CASE REVIEW FLOW — linear + side-door
========================================================================= */

function CaseReviewFlow() {
  const nodes: FlowNode[] = [
    { id: "00", name: "Today", role: "hub" },
    { id: "CR·A", name: "Style" },
    { id: "02", name: "Camera", role: "shared" },
    { id: "04", name: "Processing", role: "shared" },
    { id: "CR·1", name: "History" },
    { id: "CR·2", name: "Exam" },
    { id: "CR·3", name: "Labs" },
    { id: "CR·4", name: "Formulation" },
    { id: "CR·5", name: "Refined dx + plan" },
  ];

  return (
    <section className="mb-24">
      <SectionHeader
        eyebrow="§ 02 · Case Review flow"
        title="Linear refinement · side-door Q&A"
        blurb="Solid arrows — primary walk. Dotted — Ward Q&A reachable from every step. Bone-dashed nodes are shared with Discharge."
      />

      <div className="mt-10 border border-sand bg-paper p-6 md:p-8 space-y-10">
        <FlowChain nodes={nodes} accent="mint" />

        <div className="relative">
          <div className="absolute inset-x-12 top-1/2 h-px border-t border-dashed border-coral-300" />
          <div className="relative flex items-center justify-center">
            <div className="border-2 border-dashed border-coral-400 bg-coral-100 px-4 py-2.5 text-center">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-coral-600">
                CR·Q · side-door
              </div>
              <div className="font-display text-base text-ink leading-tight mt-0.5">
                Ward questions
              </div>
              <div className="text-[10px] text-ink/60 italic mt-0.5">
                reachable from every case-review step
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <LegendChip tone="coral" label="Hub" hint="entry point" />
          <LegendChip tone="mint" label="Case Review" hint="CR·A — CR·5 + CR·Q" />
          <LegendChip tone="bone" label="Shared" hint="Camera · Processing" />
        </div>

        <div className="rounded-lg border border-coral-200 bg-coral-100/30 px-3 py-2 text-[11px] text-ink/80 leading-snug">
          <span className="font-mono uppercase text-[9.5px] tracking-[0.15em] text-coral-600 mr-1">
            First-run note ·
          </span>
          CR·A Style only appears the first time (or when the doctor taps{" "}
          <em>Change →</em> on the Home Hub style card). Returning users jump
          straight from <span className="font-mono">00</span> to Camera.
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DISCHARGE SUMMARY FLOW — wrapping chain with optional nodes
========================================================================= */

function DischargeFlow() {
  const chain = [
    { id: "00", name: "Today", role: "hub" as const },
    { id: "02", name: "Camera" },
    { id: "03", name: "Upload" },
    { id: "04", name: "Processing" },
    { id: "05", name: "Demographics" },
    { id: "06", name: "Diagnosis" },
    { id: "07", name: "Hospital course" },
    { id: "08", name: "Investigations" },
    { id: "09", name: "Procedures" },
    { id: "10", name: "Medications" },
    { id: "11", name: "Follow-up" },
    { id: "12", name: "Red flags" },
    { id: "16", name: "PDF Preview" },
    { id: "17", name: "Export & Share" },
    { id: "18", name: "Recent Drafts" },
  ];

  return (
    <section className="mb-24">
      <SectionHeader
        eyebrow="§ 03 · Discharge Summary flow"
        title="Sectioned review pipe"
        blurb="14-step one-way pipe. Edit states pop over any review. Onboarding, Settings, Subscription are access-anytime."
      />

      <div className="mt-10 border border-sand bg-paper p-6 md:p-8 space-y-8">
        <FlowChain nodes={chain} accent="teal" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <OverlayGroup
            label="Edit states · pop over any review"
            tone="bone"
            items={[
              { id: "13", name: "Bullet ↔ Prose" },
              { id: "14", name: "Edit Mode" },
              { id: "15", name: "Template Picker" },
            ]}
          />
          <OverlayGroup
            label="Access anytime"
            tone="bone"
            items={[
              { id: "01", name: "Onboarding · first run" },
              { id: "19", name: "Settings · header" },
              { id: "22", name: "Subscription · banner" },
            ]}
          />
          <OverlayGroup
            label="Errors · from Processing"
            tone="coral"
            items={[
              { id: "20", name: "Poor photo → Camera" },
              { id: "21", name: "Extraction failed → retry" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function OverlayGroup({
  label,
  tone,
  items,
}: {
  label: string;
  tone: "bone" | "coral";
  items: Screen[];
}) {
  const pillTone = tone === "coral" ? "coral" : "bone";
  return (
    <div
      className={`border ${
        tone === "coral" ? "border-coral-200 bg-coral-100/30" : "border-sand bg-bone/30"
      } p-3`}
    >
      <div
        className={`text-[10px] font-mono uppercase tracking-[0.15em] mb-2 ${
          tone === "coral" ? "text-coral-600" : "text-ink/55"
        }`}
      >
        — {label}
      </div>
      <div className="space-y-1.5">
        {items.map((i) => (
          <ScreenPill key={i.id} tone={pillTone} {...i} />
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   SHARED PRIMITIVES — Venn-style layout
========================================================================= */

function SharedPrimitives() {
  const shared = [
    "02 · Camera Capture",
    "04 · AI Processing",
    "Design tokens · paper / ink / teal / coral",
    "Claude Sonnet 4.6 · via AI Gateway",
    "DPDP consent · in-memory images",
  ];

  return (
    <section className="mb-24">
      <SectionHeader
        eyebrow="§ 04 · Shared primitives"
        title="One scanner · two destinations"
        blurb="Both modules reuse the capture + extraction pipeline. Divergence is what happens after — a formulation, or a sectioned summary."
      />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-6 items-start">
        <div className="border border-mint-300 bg-mint-100/60 p-5">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-teal-700">
            Case Review
          </div>
          <div className="font-display text-2xl text-ink mt-1">
            Formulation output
          </div>
          <div className="text-[11.5px] text-ink/70 mt-2 leading-snug">
            HPI table · timeline · gaps · working dx · one-paragraph
            presentation · principle-based plan · ward Q&A.
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["CR·1", "CR·2", "CR·3", "CR·4", "CR·5", "CR·Q"].map((s) => (
              <span
                key={s}
                className="text-[10px] font-mono bg-paper border border-mint-300 rounded px-1.5 py-0.5 text-teal-700"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="border border-ink bg-ink text-paper p-5 min-w-[240px]">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-paper/60">
            Shared substrate
          </div>
          <div className="font-display text-2xl leading-tight mt-1">
            ↓ one scanner
          </div>
          <ul className="mt-3 space-y-1.5 text-[11.5px] text-paper/85 leading-snug">
            {shared.map((s) => (
              <li key={s} className="flex items-start gap-2">
                <span className="mt-1.5 w-1 h-1 bg-coral-400 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-sand bg-bone/60 p-5">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink/55">
            Discharge Summary
          </div>
          <div className="font-display text-2xl text-ink mt-1">
            Summary output
          </div>
          <div className="text-[11.5px] text-ink/70 mt-2 leading-snug">
            Demographics · diagnosis · hospital course · investigations ·
            procedures · meds · follow-up · red flags · PDF.
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["05", "06", "07", "08", "09", "10", "11", "12", "16", "17"].map(
              (s) => (
                <span
                  key={s}
                  className="text-[10px] font-mono bg-paper border border-sand rounded px-1.5 py-0.5 text-ink/75"
                >
                  {s}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HUB TILE → DESTINATION MAP
========================================================================= */

function HubTileMap() {
  const rows: {
    tile: string;
    tone: "coral" | "mint" | "teal" | "bone";
    dest: string;
    trigger: string;
  }[] = [
    {
      tile: "Refine a case",
      tone: "coral",
      dest: "CR·A → 02 → 04 → CR·1 — CR·5",
      trigger: "before rounds · patient needs framing",
    },
    {
      tile: "Quick question",
      tone: "mint",
      dest: "CR·Q (modal over open case)",
      trigger: "mid-round · protocol / score / cut-off",
    },
    {
      tile: "Summary draft",
      tone: "teal",
      dest: "02 → 03 → 04 → 05 — 12 → 16 → 17",
      trigger: "discharge day · patient going home",
    },
    {
      tile: "Open drafts",
      tone: "bone",
      dest: "18 · Recent Drafts",
      trigger: "returning to unfinished work",
    },
    {
      tile: "Style card · Change →",
      tone: "bone",
      dest: "CR·A Teaching Style",
      trigger: "before a new case · changing voice",
    },
    {
      tile: "Settings (header)",
      tone: "bone",
      dest: "19 · Settings",
      trigger: "signature · letterhead · language · privacy",
    },
  ];

  const toneMap = {
    coral: "bg-coral-500 text-paper",
    mint: "bg-mint-200 text-teal-700",
    teal: "bg-teal-700 text-paper",
    bone: "bg-bone text-ink/70 border border-sand",
  } as const;

  return (
    <section className="mb-16">
      <SectionHeader
        eyebrow="§ 05 · Hub tile → destination"
        title="What each 00·Today action does"
        blurb="One-glance map from every button on the Home Hub to the screen it lands on."
      />

      <div className="mt-10 border border-sand bg-paper overflow-hidden">
        <div className="hidden md:grid grid-cols-[200px,1fr,1fr] bg-bone/60 border-b border-sand px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-ink/55">
          <div>Tile</div>
          <div>Destination</div>
          <div>Typical trigger</div>
        </div>
        {rows.map((r, i) => (
          <div
            key={r.tile}
            className={`grid grid-cols-1 md:grid-cols-[200px,1fr,1fr] items-baseline px-4 py-3 gap-2 ${
              i !== rows.length - 1 ? "border-b border-sand/70" : ""
            }`}
          >
            <div>
              <span
                className={`inline-block px-3 py-1 text-[10.5px] font-mono uppercase tracking-[0.1em] ${toneMap[r.tone]}`}
              >
                {r.tile}
              </span>
            </div>
            <div className="text-[12.5px] text-ink font-mono leading-snug">
              {r.dest}
            </div>
            <div className="text-[11.5px] text-ink/65 italic leading-snug">
              {r.trigger}
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-ink/50 mt-4 font-mono uppercase tracking-[0.15em]">
        source of truth —{" "}
        <span className="text-coral-500">app/screens-data.ts</span>
      </p>
    </section>
  );
}

/* =========================================================================
   SHARED: section header, flow chain, legend chip
========================================================================= */

function SectionHeader({
  eyebrow,
  title,
  blurb,
}: {
  eyebrow: string;
  title: string;
  blurb: string;
}) {
  return (
    <div className="border-b border-sand pb-5">
      <div className="text-xs font-mono uppercase tracking-[0.3em] text-coral-500">
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl md:text-5xl text-ink mt-2 leading-tight">
        {title}
      </h2>
      <p className="text-[13.5px] md:text-base text-ink/65 mt-3 max-w-3xl leading-relaxed">
        {blurb}
      </p>
    </div>
  );
}

type FlowNode = {
  id: string;
  name: string;
  role?: "hub" | "shared";
};

function FlowChain({
  nodes,
  accent,
}: {
  nodes: FlowNode[];
  accent: "mint" | "teal";
}) {
  const accentArrow = accent === "mint" ? "text-teal-700" : "text-teal-700";
  return (
    <div className="flex flex-wrap items-stretch gap-y-3">
      {nodes.map((n, i) => (
        <div key={n.id + i} className="flex items-stretch">
          <FlowNodeCard node={n} accent={accent} />
          {i !== nodes.length - 1 && (
            <div
              className={`flex items-center px-1.5 font-mono text-base ${accentArrow}`}
            >
              →
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function FlowNodeCard({
  node,
  accent,
}: {
  node: FlowNode;
  accent: "mint" | "teal";
}) {
  const isHub = node.role === "hub";
  const isShared = node.role === "shared";

  const bg = isHub
    ? "bg-coral-500 text-paper border-coral-500"
    : isShared
      ? "bg-bone/60 text-ink/80 border-sand border-dashed"
      : accent === "mint"
        ? "bg-mint-100 text-ink border-mint-300"
        : "bg-teal-50 text-ink border-teal-200";

  return (
    <div
      className={`rounded-lg border px-2.5 py-1.5 min-w-[86px] ${bg}`}
    >
      <div
        className={`text-[9.5px] font-mono uppercase tracking-[0.15em] ${
          isHub ? "text-paper/70" : "text-coral-500"
        }`}
      >
        {node.id}
      </div>
      <div
        className={`text-[11.5px] leading-tight mt-0.5 ${
          isHub ? "font-medium" : ""
        }`}
      >
        {node.name}
      </div>
    </div>
  );
}

function LegendChip({
  tone,
  label,
  hint,
}: {
  tone: "coral" | "mint" | "bone";
  label: string;
  hint: string;
}) {
  const swatch =
    tone === "coral"
      ? "bg-coral-500"
      : tone === "mint"
        ? "bg-mint-300"
        : "bg-sand border border-ink/20";
  return (
    <div className="flex items-center gap-2 rounded-lg border border-sand bg-bone/30 px-3 py-2">
      <span className={`w-3 h-3 rounded ${swatch} shrink-0`} />
      <div className="flex-1 min-w-0">
        <div className="text-[11.5px] text-ink font-medium leading-tight">
          {label}
        </div>
        <div className="text-[10px] text-ink/55 italic leading-tight">
          {hint}
        </div>
      </div>
    </div>
  );
}
