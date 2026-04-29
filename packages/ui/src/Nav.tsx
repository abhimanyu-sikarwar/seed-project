"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const path = usePathname();
  const is = (p: string) => path === p;

  const linkClass = (active: boolean) =>
    `text-xs font-mono uppercase tracking-[0.15em] px-2.5 py-1 transition-colors ${
      active
        ? "bg-ink text-paper"
        : "text-ink/60 hover:text-coral-500 hover:bg-bone"
    }`;

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md bg-paper/85 border-b border-sand">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-3 shrink-0">
          <span className="font-display text-xl md:text-2xl text-ink leading-none">
            m<em className="italic text-coral-500">charge</em>
          </span>
          <span className="text-xs font-mono text-ink/50 uppercase tracking-[0.2em] hidden sm:inline">
            wireframe board
          </span>
        </Link>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link href="/" className={linkClass(is("/"))}>
            Screens
          </Link>
          <Link href="/sitemap" className={linkClass(is("/sitemap"))}>
            Sitemap + flow
          </Link>
          <span className="hidden md:inline text-[10.5px] font-mono text-ink/45 ml-2 uppercase tracking-[0.15em]">
            v0.2 · 30 screens
          </span>
        </div>
      </div>
    </nav>
  );
}
