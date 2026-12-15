import LegalPage from "@/components/LegalPage";
import { ADDRESS_LINE, BUSINESS } from "@/lib/site";
import { POLICY_UPDATED } from "@/lib/policies";

export const metadata = {
  title: "Terms and Conditions",
  description: `Terms for enquiries and bookings made with ${BUSINESS.legalName}, Srinagar.`,
  alternates: { canonical: "/terms-and-conditions/" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms and Conditions" updated={POLICY_UPDATED}>
      <p>
        These terms apply to enquiries and bookings made with {BUSINESS.legalName}, {ADDRESS_LINE} (J&amp;K Tourism
        Department Licence No. {BUSINESS.licenceNo}).
      </p>

      <h3>How booking works</h3>
      <ol>
        <li>You send an enquiry through this website, by phone, WhatsApp or email.</li>
        <li>We send you a written quote with the itinerary, inclusions, exclusions, price and cancellation terms.</li>
        <li>You confirm the booking and make the payment set out in your quote.</li>
        <li>We send you a written booking confirmation. A booking is confirmed only after this confirmation.</li>
      </ol>
      <p>
        Quotes are based on availability when they are sent and may change until the booking is confirmed. Prices on
        this website are &quot;starting from&quot; prices per person; the final price depends on travel dates, group
        size and hotel category.
      </p>

      <h3>What is included and excluded</h3>
      <p>
        Your quote lists exactly what is included, such as hotel or houseboat stays, meals, a private cab and
        sightseeing. Anything not listed is excluded. Flights or trains to and from Srinagar are not included unless
        your quote says so. Sample itineraries on this website are for guidance only.
      </p>

      <h3>Refunds and cancellations</h3>
      <p>
        Cancellations and refunds follow our <a href="/refund-and-cancellation-policy/">Refund &amp; Cancellation
        Policy</a> and the terms in your quote.
      </p>

      <h3>Your responsibilities</h3>
      <ul>
        <li>Give correct names, contact details and travel dates for everyone travelling.</li>
        <li>Carry a valid government photo ID for each traveller, as hotels and local authorities require.</li>
        <li>Be ready at the agreed pick-up times and follow the rules of hotels, houseboats and local authorities.</li>
        <li>Tell us before booking about any health or mobility needs that may affect the itinerary.</li>
      </ul>

      <h3>Changes during travel</h3>
      <p>
        Weather, road closures, local regulations or other events beyond our control may require changes to
        sightseeing or routes. We will suggest the closest available alternative.
      </p>

      <h3>Third-party services and liability</h3>
      <p>
        Hotels, houseboats and activities such as the Gulmarg Gondola, pony rides and local union vehicles are run by
        third parties, and their own rules and charges apply. We arrange these services for you with care, but we are
        not responsible for loss, injury, delay or extra cost caused by third parties or by events beyond our control.
      </p>

      <h3>Jurisdiction</h3>
      <p>
        These terms are governed by the laws of India. Any dispute is subject to the courts at Srinagar, Jammu and
        Kashmir.
      </p>

      <h3>Contact</h3>
      <p>
        {BUSINESS.legalName}, {ADDRESS_LINE}. Phone {BUSINESS.phoneDisplay}, email{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
    </LegalPage>
  );
}
