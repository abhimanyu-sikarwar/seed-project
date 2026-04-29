import type { Metadata } from "next";
import {
  LegalLayout,
  LegalSection,
} from "../components/sections/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of use — mcharge",
  description:
    "Terms governing use of mcharge as a teaching aid for clinical work. mcharge does not practise medicine; the doctor signs.",
};

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="terms of use"
      title={
        <>
          A teaching aid.{" "}
          <em className="italic text-coral-600">The doctor signs.</em>
        </>
      }
      lede="These terms govern your use of mcharge. The most important line, repeated wherever it should be: mcharge produces drafts and framing — the registered clinician is responsible for every clinical decision."
      updated="29 Apr 2026"
    >
      <LegalSection heading="1. Acceptance">
        <p>
          By creating an account or using mcharge you agree to these Terms,
          our{" "}
          <a className="underline" href="/privacy">
            Privacy Policy
          </a>
          , and our{" "}
          <a className="underline" href="/refunds">
            Refunds & Cancellation Policy
          </a>
          . If you are using mcharge on behalf of an institution, you confirm
          that you have authority to bind that institution.
        </p>
      </LegalSection>

      <LegalSection heading="2. Eligibility">
        <p>
          mcharge is intended for use by registered medical practitioners,
          residents, and fellows in India. We may verify MCI/NMC registration
          before granting access. You agree not to share login credentials.
        </p>
      </LegalSection>

      <LegalSection heading="3. What mcharge is — and is not">
        <p>
          mcharge is software that turns a photographed case sheet into a
          teacher-style formulation. It is a teaching aid. It is not a medical
          device, it does not diagnose, it does not prescribe, and it does not
          replace clinical judgement, examination, or consultation.
        </p>
        <p>
          Outputs may be incomplete, outdated, or wrong. The registered
          clinician using mcharge is responsible for clinical interpretation,
          for verifying every fact against the patient in front of them, and
          for the final note that goes into the chart.
        </p>
      </LegalSection>

      <LegalSection heading="4. Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            Upload images or text that you do not have a clinical right to
            access.
          </li>
          <li>
            Disable, bypass, or attempt to defeat the on-device redaction of
            patient identifiers.
          </li>
          <li>
            Use mcharge for triage of life-threatening emergencies as a
            substitute for clinical assessment.
          </li>
          <li>
            Reverse-engineer, scrape, or use mcharge to train a competing
            model.
          </li>
          <li>
            Resell, sublicense, or expose mcharge to third parties as an API.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="5. Your content, your account">
        <p>
          You retain all rights to the case sheets, drafts, and notes you
          create with mcharge. You grant us a limited licence to process them
          solely to provide the Service to you. We do not use your content to
          train models. See the{" "}
          <a className="underline" href="/privacy">
            Privacy Policy
          </a>{" "}
          for retention specifics.
        </p>
      </LegalSection>

      <LegalSection heading="6. Fees and pricing">
        <p>
          During the early-access phase, mcharge may be offered without
          charge to selected clinicians. Once paid plans launch, fees,
          billing cycles, taxes, and renewal terms will be presented at
          checkout. All amounts are in INR unless stated otherwise.
        </p>
      </LegalSection>

      <LegalSection heading="7. Suspension and termination">
        <p>
          We may suspend or terminate access for breach of these Terms,
          suspected misuse, or to protect the safety of patients or other
          clinicians. You may delete your account at any time from settings
          or by writing to{" "}
          <a className="underline" href="mailto:hi@mcharge.in">
            hi@mcharge.in
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="8. Disclaimers">
        <p>
          mcharge is provided “as is” and “as available”. To the maximum
          extent permitted by law, we disclaim all warranties, express or
          implied, including merchantability, fitness for a particular
          purpose, and non-infringement.
        </p>
      </LegalSection>

      <LegalSection heading="9. Limitation of liability">
        <p>
          To the maximum extent permitted by law, our aggregate liability for
          any claim arising out of or relating to mcharge is limited to the
          fees paid by you to us in the twelve months preceding the claim, or
          INR 5,000, whichever is greater. We are not liable for indirect,
          incidental, or consequential damages.
        </p>
      </LegalSection>

      <LegalSection heading="10. Indemnity">
        <p>
          You agree to indemnify and hold us harmless against claims arising
          from your use of mcharge in violation of these Terms or applicable
          law, including any clinical decision taken on the basis of an
          mcharge output.
        </p>
      </LegalSection>

      <LegalSection heading="11. Governing law and disputes">
        <p>
          These Terms are governed by the laws of India. Disputes are subject
          to the exclusive jurisdiction of the courts at Bengaluru,
          Karnataka, India.
        </p>
      </LegalSection>

      <LegalSection heading="12. Contact">
        <p>
          Questions:{" "}
          <a className="underline" href="mailto:hi@mcharge.in">
            hi@mcharge.in
          </a>
          . Grievance Officer:{" "}
          <a className="underline" href="mailto:dpo@mcharge.in">
            dpo@mcharge.in
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
