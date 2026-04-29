import type { Metadata } from "next";
import {
  LegalLayout,
  LegalSection,
} from "../components/sections/LegalLayout";

export const metadata: Metadata = {
  title: "Security & responsible disclosure — mcharge",
  description:
    "How mcharge handles security: in-memory inference, India residency, sub-processors, and where to send a vulnerability report.",
};

export default function SecurityPage() {
  return (
    <LegalLayout
      eyebrow="security · responsible disclosure"
      title={
        <>
          Built like the room is{" "}
          <em className="italic text-coral-600">a hospital corridor.</em>
        </>
      }
      lede="A summary of our security posture, the sub-processors we depend on, and how to tell us about a vulnerability without lawyers in the way."
      updated="29 Apr 2026"
    >
      <LegalSection heading="1. Architecture, in one paragraph">
        <p>
          Photographs of case sheets stream from the iPad through inference
          and are discarded — nothing touches disk on our servers. Patient
          identifiers are masked on-device before any token leaves the
          client. Drafts and account data are stored in
          <span className="font-mono"> ap-south-1 </span>(Mumbai) with
          at-rest encryption (AES-256) and in-transit encryption (TLS 1.2+).
        </p>
      </LegalSection>

      <LegalSection heading="2. Model providers and ZDR">
        <p>
          We route inference through providers that honour Zero Data
          Retention. Anthropic ZDR is on by default via the AI Gateway. No
          prompt, image, or completion is retained or used to train models.
          We list our active providers in the changelog when they change.
        </p>
      </LegalSection>

      <LegalSection heading="3. Sub-processors">
        <p>
          A non-exhaustive list of vendors we depend on, the data they touch,
          and the region they process in. We will publish a versioned table
          here at general availability. Until then, write to{" "}
          <a className="underline" href="mailto:dpo@mcharge.in">
            dpo@mcharge.in
          </a>{" "}
          for the current list under NDA.
        </p>
      </LegalSection>

      <LegalSection heading="4. Account security">
        <p>
          Sign-in uses signed magic links and short-lived sessions. We do not
          store passwords. SSO and audit-trail export are on the roadmap for
          institutional accounts.
        </p>
      </LegalSection>

      <LegalSection heading="5. Responsible disclosure">
        <p>
          If you have found a security issue, please tell us before telling
          the world. Email{" "}
          <a className="underline" href="mailto:security@mcharge.in">
            security@mcharge.in
          </a>{" "}
          with reproduction steps. We will:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Acknowledge within two (2) business days.</li>
          <li>
            Provide a triage outcome within seven (7) business days, with a
            target patch window.
          </li>
          <li>
            Publicly credit the reporter (with your consent) once a fix has
            shipped.
          </li>
          <li>
            Not pursue legal action against good-faith research that respects
            patient privacy and avoids degradation of service.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="6. Out of scope">
        <p>
          Reports based on the absence of a header that does not affect a
          stated threat model, denial-of-service from volumetric traffic,
          social-engineering of our team, or attacks that require a
          compromised user device, are generally out of scope.
        </p>
      </LegalSection>

      <LegalSection heading="7. Status & incidents">
        <p>
          Material incidents are posted on{" "}
          <a className="underline" href="/changelog">
            /changelog
          </a>{" "}
          with a timeline and a remediation note. Affected users are emailed
          directly within seventy-two (72) hours, as required by the DPDP
          Act.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
