import type { Metadata } from "next";
import {
  LegalLayout,
  LegalSection,
} from "../components/sections/LegalLayout";

export const metadata: Metadata = {
  title: "Refunds & cancellation — mcharge",
  description:
    "How to cancel an mcharge subscription and when refunds apply. Pro-rated where required by law, no questions for the first seven days.",
};

export default function RefundsPage() {
  return (
    <LegalLayout
      eyebrow="refunds & cancellation"
      title={
        <>
          Cancel any time.{" "}
          <em className="italic text-coral-600">No retention games.</em>
        </>
      }
      lede="A tool for clinical work has to be easy to leave, not just easy to start. Here is how cancellation and refunds actually work."
      updated="29 Apr 2026"
    >
      <LegalSection heading="1. Early-access period">
        <p>
          During early access, mcharge may be free or offered at a founder
          price. If you were charged anything during early access, write to{" "}
          <a className="underline" href="mailto:hi@mcharge.in">
            hi@mcharge.in
          </a>{" "}
          within seven (7) days of the charge for a full refund — no reasons
          required.
        </p>
      </LegalSection>

      <LegalSection heading="2. Monthly plans">
        <p>
          You can cancel a monthly plan from settings or by writing to us at
          any time. Cancellation takes effect at the end of the current
          billing cycle. We do not pro-rate monthly subscriptions, and we do
          not refund partial months — but we also do not auto-renew anything
          you have asked us to cancel.
        </p>
      </LegalSection>

      <LegalSection heading="3. Annual plans">
        <p>
          If you cancel an annual plan within fourteen (14) days of the
          charge, we will refund the full amount. After fourteen days we
          refund the unused portion on a pro-rated basis, less the difference
          between the annual rate paid and the equivalent monthly rate for
          the months already used.
        </p>
      </LegalSection>

      <LegalSection heading="4. Failed charges and disputes">
        <p>
          If a charge looks wrong, write to{" "}
          <a className="underline" href="mailto:hi@mcharge.in">
            hi@mcharge.in
          </a>{" "}
          before raising a chargeback. We aim to resolve billing disputes
          within five (5) business days.
        </p>
      </LegalSection>

      <LegalSection heading="5. Account deletion is separate from cancellation">
        <p>
          Cancelling a paid plan stops future charges. It does not delete
          your account or your drafts. You can delete the account from
          settings, which removes drafts within thirty (30) days from
          backups.
        </p>
      </LegalSection>

      <LegalSection heading="6. How to reach us">
        <p>
          For anything billing-related, email{" "}
          <a className="underline" href="mailto:hi@mcharge.in">
            hi@mcharge.in
          </a>
          . Mention the email address on the account and the last four digits
          of the payment instrument so we can find the charge quickly.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
