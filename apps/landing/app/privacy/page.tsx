import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How we handle personal data, what we collect, and how to exercise your rights.",
};

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <div className="text-xs font-mono uppercase tracking-[0.3em] text-ink/60">
        privacy policy
      </div>
      <h1 className="font-display text-4xl md:text-5xl text-ink mt-4 leading-tight tracking-tight">
        Privacy policy
      </h1>
      <p className="mt-3 text-sm text-ink/55 font-mono uppercase tracking-[0.2em]">
        Last updated: TBD
      </p>
      <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed">
        This page describes how the Company (&ldquo;we&rdquo;, &ldquo;us&rdquo;)
        collects, uses, and protects your personal data when you use the
        Service. Replace this template with your actual policy before going
        live.
      </p>

      <Section heading="1. Who we are">
        <p>
          Replace with your legal entity name, registered address, and the
          contact email for privacy enquiries.
        </p>
      </Section>

      <Section heading="2. What we collect">
        <p>
          Describe the categories of data you collect (e.g. account data,
          content you submit, usage telemetry, device information).
        </p>
      </Section>

      <Section heading="3. How we use your data">
        <p>
          Describe the purposes for processing — providing the Service,
          authenticating users, billing, support, security, and product
          improvement.
        </p>
      </Section>

      <Section heading="4. Sharing">
        <p>
          List the categories of third parties you share data with
          (sub-processors, payment processors, analytics) and the purpose of
          each.
        </p>
      </Section>

      <Section heading="5. Retention">
        <p>
          Describe how long you keep different categories of data and the
          criteria you use to determine retention periods.
        </p>
      </Section>

      <Section heading="6. Your rights">
        <p>
          Summarise the rights available to users under applicable law
          (access, correction, deletion, portability, objection) and how to
          exercise them.
        </p>
      </Section>

      <Section heading="7. Cookies">
        <p>
          Describe the cookies and similar technologies you use and how users
          can control them.
        </p>
      </Section>

      <Section heading="8. Children">
        <p>
          State whether the Service is directed at children and what you do if
          you learn a child has registered.
        </p>
      </Section>

      <Section heading="9. Changes to this policy">
        <p>
          Describe how you communicate material changes to this policy.
        </p>
      </Section>

      <Section heading="10. Contact">
        <p>
          Provide an email address for privacy enquiries (e.g.
          privacy@example.com).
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
