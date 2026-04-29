import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security and responsible disclosure",
  description:
    "Security posture, sub-processors, and how to report a vulnerability.",
};

export default function SecurityPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <div className="text-xs font-mono uppercase tracking-[0.3em] text-ink/60">
        security &middot; responsible disclosure
      </div>
      <h1 className="font-display text-4xl md:text-5xl text-ink mt-4 leading-tight tracking-tight">
        Security
      </h1>
      <p className="mt-3 text-sm text-ink/55 font-mono uppercase tracking-[0.2em]">
        Last updated: TBD
      </p>
      <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed">
        A summary of our security posture and how to report a vulnerability.
        Replace this template with your actual policy before going live.
      </p>

      <Section heading="1. Architecture overview">
        <p>
          Describe how data flows through the Service, where it is stored,
          and the boundaries of trust.
        </p>
      </Section>

      <Section heading="2. Encryption">
        <p>
          Describe encryption at rest and in transit (e.g. AES-256 at rest,
          TLS 1.2+ in transit).
        </p>
      </Section>

      <Section heading="3. Sub-processors">
        <p>
          List the third-party providers who process data on your behalf, the
          categories of data they touch, and their region of operation.
        </p>
      </Section>

      <Section heading="4. Account security">
        <p>
          Describe authentication (e.g. password, magic link, SSO) and
          session management.
        </p>
      </Section>

      <Section heading="5. Responsible disclosure">
        <p>
          If you have found a security issue, please report it before public
          disclosure. Email security@example.com with reproduction steps. We
          will:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Acknowledge within a stated number of business days.</li>
          <li>Provide a triage outcome with a target patch window.</li>
          <li>
            Credit the reporter (with their consent) once a fix has shipped.
          </li>
          <li>
            Refrain from legal action against good-faith research that
            respects user privacy and avoids degradation of service.
          </li>
        </ul>
      </Section>

      <Section heading="6. Out of scope">
        <p>
          List the categories of reports that are out of scope (e.g. missing
          security headers without a stated threat model, volumetric DoS,
          social engineering, attacks requiring a compromised user device).
        </p>
      </Section>

      <Section heading="7. Incident notification">
        <p>
          Describe how affected users are notified in the event of a material
          incident, and the target timeline.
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
