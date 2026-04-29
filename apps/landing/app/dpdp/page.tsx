import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data protection notice",
  description:
    "Data protection notice — categories of data, lawful purposes, and user rights.",
};

export default function DataProtectionPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <div className="text-xs font-mono uppercase tracking-[0.3em] text-ink/60">
        data protection notice
      </div>
      <h1 className="font-display text-4xl md:text-5xl text-ink mt-4 leading-tight tracking-tight">
        Data protection notice
      </h1>
      <p className="mt-3 text-sm text-ink/55 font-mono uppercase tracking-[0.2em]">
        Last updated: TBD
      </p>
      <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed">
        This notice explains how we handle personal data, the lawful basis
        for processing, and the rights available to users. Replace this
        template with a notice tailored to the laws applicable to your
        Service before going live.
      </p>

      <Section heading="1. Data controller">
        <p>
          Identify the legal entity that determines the purposes and means of
          processing, and provide contact details for data protection
          enquiries.
        </p>
      </Section>

      <Section heading="2. Categories of personal data">
        <p>
          List the categories of data you process (e.g. account identifiers,
          content submitted, usage telemetry).
        </p>
      </Section>

      <Section heading="3. Purposes and lawful basis">
        <p>
          For each purpose, state the lawful basis (e.g. consent, contract,
          legitimate interest) under the laws applicable to your users.
        </p>
      </Section>

      <Section heading="4. User rights">
        <p>Describe the rights available to users, which may include:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Access to a summary of personal data held about them.</li>
          <li>Correction of inaccurate or incomplete data.</li>
          <li>Erasure of data no longer needed.</li>
          <li>Portability where applicable.</li>
          <li>Withdrawal of consent, going forward.</li>
        </ul>
      </Section>

      <Section heading="5. How to exercise rights">
        <p>
          Describe how users can submit a request, the verification you
          require, and your target response time.
        </p>
      </Section>

      <Section heading="6. Retention">
        <p>
          Describe retention periods for each category of data and the
          criteria used to determine them.
        </p>
      </Section>

      <Section heading="7. Cross-border transfers">
        <p>
          Describe any cross-border transfers and the safeguards in place
          (e.g. standard contractual clauses, adequacy decisions).
        </p>
      </Section>

      <Section heading="8. Breach notification">
        <p>
          Describe how affected users and supervisory authorities are
          notified in the event of a personal-data breach, and the target
          timeline.
        </p>
      </Section>

      <Section heading="9. Grievance redressal">
        <p>
          Describe how a user can escalate a grievance, including the
          relevant supervisory authority where applicable.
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
