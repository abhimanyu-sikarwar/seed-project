import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "seed-project",
  },
  description: "Placeholder description.",
  alternates: {
    canonical: "/",
  },
};

export default function LandingPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <h1 className="font-display text-4xl md:text-5xl text-ink leading-tight tracking-tight">
        seed-project · web-app
      </h1>
      <p className="mt-4 text-base md:text-lg text-ink/70 leading-relaxed">
        Replace this page with your app shell.
      </p>
    </main>
  );
}
