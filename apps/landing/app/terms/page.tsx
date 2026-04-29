import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "Terms governing use of the Service, including eligibility, acceptable use, and liability.",
};

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <div className="text-xs font-mono uppercase tracking-[0.3em] text-ink/60">
        terms of service
      </div>
      <h1 className="font-display text-4xl md:text-5xl text-ink mt-4 leading-tight tracking-tight">
        Terms of service
      </h1>
      <p className="mt-3 text-sm text-ink/55 font-mono uppercase tracking-[0.2em]">
        Last updated: TBD
      </p>
      <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed">
        These Terms govern your use of the Service. Replace this template with
        your actual terms — drafted or reviewed by counsel — before going
        live.
      </p>

      <Section heading="1. Acceptance">
        <p>
          By creating an account or using the Service, you agree to these
          Terms and the linked policies (Privacy Policy, Refunds Policy).
        </p>
      </Section>

      <Section heading="2. Eligibility">
        <p>
          State who is eligible to use the Service (e.g. age, jurisdiction,
          professional qualification if any).
        </p>
      </Section>

      <Section heading="3. Accounts">
        <p>
          Describe account creation, credentials, and the user&rsquo;s
          responsibility to keep them secure.
        </p>
      </Section>

      <Section heading="4. Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Use the Service in violation of applicable law.</li>
          <li>Attempt to access data or accounts you have no right to.</li>
          <li>Reverse-engineer or scrape the Service.</li>
          <li>Resell or sublicense the Service without permission.</li>
          <li>Interfere with or disrupt the Service.</li>
        </ul>
      </Section>

      <Section heading="5. Your content">
        <p>
          You retain rights to content you submit. You grant us a limited
          licence to process it solely to provide the Service.
        </p>
      </Section>

      <Section heading="6. Fees and billing">
        <p>
          Describe pricing, billing cycles, taxes, and renewal terms. Link to
          the refunds policy.
        </p>
      </Section>

      <Section heading="7. Suspension and termination">
        <p>
          Describe the conditions under which you may suspend or terminate
          accounts, and how a user may close their account.
        </p>
      </Section>

      <Section heading="8. Disclaimers">
        <p>
          The Service is provided &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo;. To the extent permitted by law, we disclaim all
          warranties.
        </p>
      </Section>

      <Section heading="9. Limitation of liability">
        <p>
          Describe the cap on liability and exclusion of indirect or
          consequential damages, as permitted by applicable law.
        </p>
      </Section>

      <Section heading="10. Indemnity">
        <p>
          Describe the user&rsquo;s indemnity obligations for misuse of the
          Service.
        </p>
      </Section>

      <Section heading="11. Governing law and disputes">
        <p>
          State the governing law and the forum for disputes.
        </p>
      </Section>

      <Section heading="12. Contact">
        <p>
          Provide an email address for legal enquiries (e.g.
          legal@example.com).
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
