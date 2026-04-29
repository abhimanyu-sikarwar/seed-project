import type { Metadata } from "next";
import { Nav } from "../components/sections/Nav";
import { Footer } from "../components/sections/Footer";

export const metadata: Metadata = {
  title: "Changelog — seed-project",
  description:
    "What changed and when. Material product, privacy, and security updates to seed-project.",
};

type Entry = {
  version: string;
  date: string;
  tag: "product" | "privacy" | "security" | "site";
  title: string;
  body: string;
};

const entries: Entry[] = [
  {
    version: "v0.2.1",
    date: "29 Apr 2026",
    tag: "site",
    title: "Footer, legal pages, and changelog",
    body: "Added /privacy, /terms, /refunds, /security, /dpdp and this page. Footer now carries a Legal column and a compact policy strip beside the copyright. No product behaviour changed.",
  }
];

const tagStyles: Record<Entry["tag"], string> = {
  product: "bg-coral-50 text-coral-700 border-coral-200",
  privacy: "bg-teal-50 text-teal-700 border-teal-200",
  security: "bg-ink/5 text-ink/80 border-ink/15",
  site: "bg-sand/40 text-ink/70 border-sand",
};

export default function ChangelogPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative max-w-[1280px] mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-10 z-10">
          <div className="text-xs font-mono uppercase tracking-[0.3em] text-coral-700">
            // changelog
          </div>
          <h1 className="font-display text-4xl md:text-5xl xl:text-6xl text-ink mt-5 leading-[1.02] tracking-tight max-w-4xl">
            What changed.{" "}
            <em className="italic text-coral-600">When and why.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-ink/65 leading-relaxed">
            Material product, privacy, and security updates. Smaller fixes
            land in the app without an entry here. Tagged so you can filter
            in your head.
          </p>
        </section>

        <section className="relative max-w-[1280px] mx-auto px-6 md:px-10 pb-24 md:pb-28 z-10">
          <ol className="border-t border-sand">
            {entries.map((e) => (
              <li
                key={e.version}
                className="flex gap-6 lg:gap-10 py-8 border-b border-sand"
              >
                <div className="flex flex-col gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-ink/75">
                  <span className="text-ink/85">{e.version}</span>
                  <span>{e.date}</span>
                  <span
                    className={`mt-1 self-start border px-2 py-0.5 text-[10px] tracking-[0.18em] ${tagStyles[e.tag]}`}
                  >
                    {e.tag}
                  </span>
                </div>
                <div className="w-full">
                  <h2 className="font-display text-xl md:text-xl text-ink leading-tight tracking-tight">
                    {e.title}
                  </h2>
                  <p className="mt-2 text-md md:text-md text-ink/80 leading-relaxed">
                    {e.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 text-[11.5px] font-mono uppercase tracking-[0.18em] text-ink/75">
            — Older entries appear once we have older entries to keep.
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
