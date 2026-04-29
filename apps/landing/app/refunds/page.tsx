import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refunds and cancellation",
  description: "How to cancel a subscription and when refunds apply.",
};

export default function RefundsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <div className="text-xs font-mono uppercase tracking-[0.3em] text-ink/60">
        refunds &amp; cancellation
      </div>
      <h1 className="font-display text-4xl md:text-5xl text-ink mt-4 leading-tight tracking-tight">
        Refunds and cancellation
      </h1>
      <p className="mt-3 text-sm text-ink/55 font-mono uppercase tracking-[0.2em]">
        Last updated: TBD
      </p>
      <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed">
        This page describes how cancellations and refunds work. Replace this
        template with your actual policy before going live.
      </p>

      <Section heading="1. Cancellation">
        <p>
          Describe how a user can cancel a paid plan and when the
          cancellation takes effect.
        </p>
      </Section>

      <Section heading="2. Monthly plans">
        <p>
          Describe the refund treatment for monthly subscriptions
          (e.g. no pro-rated refunds; cancel anytime; access continues until
          the end of the billing cycle).
        </p>
      </Section>

      <Section heading="3. Annual plans">
        <p>
          Describe the refund treatment for annual subscriptions (e.g. full
          refund within a stated window, pro-rated thereafter, etc.).
        </p>
      </Section>

      <Section heading="4. Failed charges and disputes">
        <p>
          Describe how to dispute a charge and your target turnaround for
          billing enquiries.
        </p>
      </Section>

      <Section heading="5. Account deletion">
        <p>
          Clarify that cancellation stops future charges but does not by
          itself delete the account or its data.
        </p>
      </Section>

      <Section heading="6. Contact">
        <p>
          Provide an email address for billing enquiries (e.g.
          billing@example.com).
        </p>
      </Section>
    </main>
  );
}

function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl md:text-2xl text-ink leading-tight tracking-tight">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-base text-ink/75 leading-relaxed">
        {children}
      </div>
    </section>
  );
}
