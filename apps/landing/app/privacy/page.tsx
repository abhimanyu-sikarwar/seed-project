import type { Metadata } from "next";
import {
  LegalLayout,
  LegalSection,
} from "../components/sections/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy policy — mcharge",
  description:
    "How mcharge handles photographs, drafts, and account data. DPDP-aligned, zero data retention, identifiers masked client-side.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="privacy policy"
      title={
        <>
          Privacy is the posture.{" "}
          <em className="italic text-coral-600">Not the disclaimer.</em>
        </>
      }
      lede="A teaching aid for clinical work has to earn trust before it asks for one signup. This page explains what we collect, what we never see, and how to exercise your rights under the DPDP Act, 2023."
      updated="29 Apr 2026"
    >
      <LegalSection heading="1. Who we are">
        <p>
          mcharge is a product of Karya Labs (the “Company”, “we”, “us”), an
          entity registered in India and operating from India. References to
          “mcharge”, “the app”, or “the Service” mean the AI rounds companion
          accessible at mcharge.in and any associated mobile or iPad client.
        </p>
        <p>
          For data-protection enquiries, write to{" "}
          <a className="underline" href="mailto:dpo@mcharge.in">
            dpo@mcharge.in
          </a>
          . For general queries,{" "}
          <a className="underline" href="mailto:hi@mcharge.in">
            hi@mcharge.in
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="2. What we collect">
        <p>
          <strong>Photographs of case sheets.</strong> When you photograph a
          parcha or progress note, the image is streamed from your device to
          our inference layer and immediately discarded. Nothing touches disk
          on our servers.
        </p>
        <p>
          <strong>Drafts and formulations.</strong> The text the model
          produces is stored against your account so you can revisit it on
          rounds. You can export or delete any draft at any time.
        </p>
        <p>
          <strong>Account data.</strong> Name, work email, hospital, speciality,
          and (optionally) MCI/NMC registration number. We use this to
          gate-keep early access to clinicians.
        </p>
        <p>
          <strong>Usage telemetry.</strong> Anonymous, aggregate signals about
          which screens are opened and how often a draft is regenerated. No
          PHI, no patient identifiers, no image bytes are ever logged.
        </p>
      </LegalSection>

      <LegalSection heading="3. What we never see">
        <p>
          Patient name, UHID, phone, address, and other direct identifiers
          are redacted on-device before a single token leaves the iPad. The
          masking happens in the client, not on our servers — so a leak on
          our side cannot expose what we never received.
        </p>
      </LegalSection>

      <LegalSection heading="4. Zero data retention with model providers">
        <p>
          We route inference through providers that honour Zero Data
          Retention. For Anthropic, ZDR is enabled by default via the AI
          Gateway. No prompt, image, or completion is retained or used to
          train any model. We will list providers and ZDR status on{" "}
          <a className="underline" href="/security">
            /security
          </a>{" "}
          as we add them.
        </p>
      </LegalSection>

      <LegalSection heading="5. Where your data lives">
        <p>
          Account data, drafts, and audit logs live in the
          <span className="font-mono"> ap-south-1 </span>
          (Mumbai) region. Backups stay in-region. Sub-processors who must
          operate cross-border (for example, transactional email) are listed
          on the security page with the categories of data they touch.
        </p>
      </LegalSection>

      <LegalSection heading="6. Your rights under the DPDP Act, 2023">
        <p>
          You have the right to access, correct, and erase your personal data,
          to nominate a representative, and to grieve a decision. See the{" "}
          <a className="underline" href="/dpdp">
            DPDP notice
          </a>{" "}
          for the precise scope, response timelines, and the Data Protection
          Officer’s contact.
        </p>
      </LegalSection>

      <LegalSection heading="7. Cookies and local storage">
        <p>
          We use first-party cookies for sign-in and CSRF protection. We do
          not run third-party advertising trackers. We use privacy-respecting,
          aggregated analytics with IP truncation.
        </p>
      </LegalSection>

      <LegalSection heading="8. Children">
        <p>
          mcharge is meant for licensed clinicians. It is not directed at
          anyone under 18. If we learn that a minor has registered, we will
          delete the account.
        </p>
      </LegalSection>

      <LegalSection heading="9. Changes">
        <p>
          When we change anything material, we will note it on{" "}
          <a className="underline" href="/changelog">
            /changelog
          </a>{" "}
          and email account holders. The “Last updated” stamp at the top of
          this page always reflects the live version.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
