import LegalPage from "@/components/LegalPage";
import { ADDRESS_LINE, BUSINESS } from "@/lib/site";
import { POLICY_UPDATED, REFUND_RULES } from "@/lib/policies";

export const metadata = {
  title: "Refund & Cancellation Policy",
  description: `Refund and cancellation policy for Kashmir tour packages booked with ${BUSINESS.legalName}.`,
  alternates: { canonical: "/refund-and-cancellation-policy/" },
};

// Built only from the rules in lib/policies.js. Nothing is shown for a rule left as null.
export default function RefundPolicy() {
  const r = REFUND_RULES;
  const hasRules = Boolean(r.advance || r.cancellation?.length || r.refundDays || r.weather || r.dateChange);

  return (
    <LegalPage title="Refund & Cancellation Policy" updated={POLICY_UPDATED}>
      <p>
        This policy applies to Kashmir tour packages booked with {BUSINESS.legalName}, Srinagar (J&amp;K Tourism
        Department Licence No. {BUSINESS.licenceNo}).
      </p>

      <h3>Before you pay</h3>
      <p>
        Every booking starts with a written quote. The quote lists the itinerary, what is included and excluded, the
        price and the cancellation and refund terms for your booking. You pay nothing before you receive it.
      </p>

      {r.advance && (
        <>
          <h3>Advance to confirm a booking</h3>
          <p>{r.advance}</p>
        </>
      )}

      {r.cancellation?.length > 0 && (
        <>
          <h3>Cancellation charges</h3>
          <ul>
            {r.cancellation.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </>
      )}

      {r.refundDays && (
        <>
          <h3>Refund timeline</h3>
          <p>Refunds are made within {r.refundDays} working days of the cancellation being confirmed.</p>
        </>
      )}

      {r.weather && (
        <>
          <h3>Weather, road closures and natural disruptions</h3>
          <p>{r.weather}</p>
        </>
      )}

      {r.dateChange && (
        <>
          <h3>Changing your travel dates</h3>
          <p>{r.dateChange}</p>
        </>
      )}

      {!hasRules && (
        <p>
          The cancellation charges and refund timeline that apply to your booking are written in your quote. Please read
          them before you confirm, and ask us if anything is unclear.
        </p>
      )}

      <h3>How to cancel</h3>
      <p>
        Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or call {BUSINESS.phoneDisplay} with your name
        and travel date. We confirm every cancellation in writing.
      </p>

      <h3>Contact</h3>
      <p>
        {BUSINESS.legalName}, {ADDRESS_LINE}. Phone {BUSINESS.phoneDisplay}, email{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
    </LegalPage>
  );
}
