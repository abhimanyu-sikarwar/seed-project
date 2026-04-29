import type { Metadata } from "next";
import {
  LegalLayout,
  LegalSection,
} from "../components/sections/LegalLayout";

export const metadata: Metadata = {
  title: "DPDP notice — mcharge",
  description:
    "Notice under the Digital Personal Data Protection Act, 2023. Lawful purposes, data principal rights, and how to reach the Data Protection Officer.",
};

export default function DpdpPage() {
  return (
    <LegalLayout
      eyebrow="dpdp notice"
      title={
        <>
          DPDP-aligned, in plain English.{" "}
          <em className="italic text-coral-600">Not a wall of statute.</em>
        </>
      }
      lede="This notice explains how mcharge handles personal data under the Digital Personal Data Protection Act, 2023, what choices you have, and how to exercise them."
      updated="29 Apr 2026"
    >
      <LegalSection heading="1. Data fiduciary">
        <p>
          Karya Labs is the Data Fiduciary for personal data processed
          through mcharge. Our Data Protection Officer can be reached at{" "}
          <a className="underline" href="mailto:dpo@mcharge.in">
            dpo@mcharge.in
          </a>
          . Postal address will be published before general availability.
        </p>
      </LegalSection>

      <LegalSection heading="2. Categories of personal data">
        <p>
          We process: account identifiers (name, work email, hospital,
          speciality, optional registration number), drafts and notes you
          create, and aggregate usage telemetry. We do not process direct
          patient identifiers — these are masked on your device before they
          reach us.
        </p>
      </LegalSection>

      <LegalSection heading="3. Purposes and lawful basis">
        <p>
          We process personal data on the basis of your consent, given at
          sign-up, for the following purposes:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            Providing the mcharge service — generating drafts, storing notes,
            and helping you find them again.
          </li>
          <li>
            Verifying your eligibility as a registered medical practitioner.
          </li>
          <li>
            Improving the product through aggregate, non-identifying
            telemetry.
          </li>
          <li>
            Communicating service updates and security incidents.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="4. Your rights as a Data Principal">
        <p>You have the right to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Access a summary of personal data we hold about you.</li>
          <li>Correct or update inaccurate or incomplete data.</li>
          <li>Erase data we no longer need to retain.</li>
          <li>
            Nominate another individual to exercise your rights in the event
            of death or incapacity.
          </li>
          <li>
            Grieve a decision, with a written response from the DPO within
            the statutory timeline.
          </li>
          <li>Withdraw consent at any time, going forward.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="5. How to exercise your rights">
        <p>
          Email{" "}
          <a className="underline" href="mailto:dpo@mcharge.in">
            dpo@mcharge.in
          </a>{" "}
          from the address on your account, telling us which right you want
          to exercise. We respond to access and erasure requests within
          thirty (30) days. We may verify identity before acting on a
          request to protect against impersonation.
        </p>
      </LegalSection>

      <LegalSection heading="6. Retention">
        <p>
          Drafts are retained while your account is active and for thirty
          (30) days after deletion to allow recovery. Audit logs are retained
          for one year for security and compliance. Backups roll off within
          ninety (90) days.
        </p>
      </LegalSection>

      <LegalSection heading="7. Cross-border transfers">
        <p>
          Personal data is stored in India (
          <span className="font-mono">ap-south-1</span>). A small set of
          sub-processors — for example, transactional email — may operate
          cross-border. These sub-processors are listed on{" "}
          <a className="underline" href="/security">
            /security
          </a>{" "}
          and are subject to contractual safeguards.
        </p>
      </LegalSection>

      <LegalSection heading="8. Breach notification">
        <p>
          In the event of a personal-data breach, we will notify affected
          users and the Data Protection Board within seventy-two (72) hours,
          as required by the DPDP Act.
        </p>
      </LegalSection>

      <LegalSection heading="9. Grievance redressal">
        <p>
          If you are not satisfied with our response, you may approach the
          Data Protection Board of India. The contact details for the Board
          will be added here once they are notified by the central
          government.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
