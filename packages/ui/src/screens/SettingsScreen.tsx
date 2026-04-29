import { Pill } from "../Pill";

export function SettingsScreen() {
  return (
    <div className="h-full flex flex-col bg-paper">
      <div className="px-6 pt-8 pb-4 border-b border-sand">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-coral-700">
          // 19 · settings
        </div>
        <h2 className="font-display text-2xl text-ink leading-tight mt-2">
          Settings
        </h2>
      </div>

      <div className="flex-1 px-6 py-5 overflow-y-auto space-y-5">
        <Group title="Profile">
          <Row label="Name" value="Dr. [your name], MD, DM Gastro" />
          <Row label="NMC number" value="UP/MBBS/94821" tone="verified" />
          <Row label="Hospital" value="[Your hospital]" />
        </Group>

        <Group title="Signature block">
          <div className="border border-sand bg-bone/30 p-3 space-y-1 text-[11.5px] text-ink/80 leading-snug">
            <div>Dr. [your name]</div>
            <div>MD, DM Gastroenterology</div>
            <div>Assistant Professor · Dept. of Gastroenterology</div>
            <div>[Your hospital · address · PIN]</div>
            <div className="font-mono text-ink/75 text-[10.5px] mt-1">
              NMC: UP/MBBS/94821
            </div>
          </div>
          <button className="text-[11px] font-mono uppercase tracking-[0.15em] text-coral-700 mt-2">
            Edit signature block →
          </button>
        </Group>

        <Group title="Letterhead">
          <div className="border border-sand bg-paper p-3 flex items-center gap-3">
            <div className="w-12 h-14 rounded bg-bone border border-sand flex items-center justify-center text-[8px] font-mono text-ink/75 uppercase tracking-wider">
              PNG
            </div>
            <div className="flex-1">
              <div className="text-[12.5px] text-ink">sgpgi_letterhead.png</div>
              <div className="text-[10px] font-mono text-ink/75 mt-0.5">
                Top 80 mm of every page · 300 DPI
              </div>
            </div>
            <button className="text-[10px] font-mono uppercase tracking-[0.15em] text-coral-700">
              Replace
            </button>
          </div>
        </Group>

        <Group title="Output language">
          <div className="inline-flex border border-sand bg-bone/40 p-0.5 text-[10px] font-mono uppercase tracking-wider">
            <button className="px-3 py-1 bg-teal-700 text-paper">
              English
            </button>
            <button className="px-3 py-1 text-ink/75">
              Hindi
            </button>
            <button className="px-3 py-1 text-ink/75">
              Both
            </button>
          </div>
          <div className="text-[11px] text-ink/80 mt-2">
            Patient copy is always generated in both when enabled.
          </div>
        </Group>

        <Group title="Privacy">
          <Row label="Zero-data-retention" value="Enabled" tone="verified" />
          <Row label="Session drafts" value="Local (MMKV) only" />
          <Row label="Export history" value="Cleared after 7 years" />
          <button className="text-[11px] font-mono uppercase tracking-[0.15em] text-coral-700 mt-2">
            Download all my data →
          </button>
        </Group>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-sand bg-bone/30 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75">
        <span>seed-project v0.1 · build 042</span>
        <span className="text-coral-700">Sign out</span>
      </div>
    </div>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-teal-700 mb-2">
        — {title}
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function Row({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "verified";
}) {
  return (
    <div className="flex items-baseline gap-3 border-b border-sand/70 py-2">
      <div className="w-32 text-[10px] font-mono uppercase tracking-[0.15em] text-ink/75 shrink-0">
        {label}
      </div>
      <div className="flex-1 text-[12.5px] text-ink">{value}</div>
      {tone === "verified" && <Pill tone="mint">Verified</Pill>}
    </div>
  );
}
