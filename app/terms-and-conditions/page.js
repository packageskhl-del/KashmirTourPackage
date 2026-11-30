import LegalPage from "@/components/LegalPage";
import { ADDRESS_LINE, BUSINESS } from "@/lib/site";

export const metadata = {
  title: "Terms and Conditions",
  description: "Terms for enquiries and bookings made with Kashmir Holiday Lab.",
  alternates: { canonical: "/terms-and-conditions/" },
};

// Placeholder terms: replace with your actual booking, payment and cancellation policy.
export default function Terms() {
  return (
    <LegalPage title="Terms and Conditions" updated="29 November 2026">
      <p>These terms apply to enquiries and bookings made with {BUSINESS.name}.</p>
      <h3>Quotes and itineraries</h3>
      <p>
        Quotes are based on availability at the time they are shared and may change until a booking is confirmed.
        Sample itineraries on this website are for guidance only.
      </p>
      <h3>Bookings and payments</h3>
      <p>
        A booking is confirmed only after we share written confirmation. Payment, cancellation and refund terms are
        provided with each quote.
      </p>
      <h3>Changes during travel</h3>
      <p>
        Weather, road conditions, local regulations or other events beyond our control may require changes to
        sightseeing or routes. We will suggest the closest available alternative.
      </p>
      <h3>Third-party services</h3>
      <p>
        Activities such as the Gulmarg Gondola, pony rides and local union vehicles are run by third parties, and their
        own rules and charges apply.
      </p>
      <h3>Contact</h3>
      <p>
        {BUSINESS.name}, {ADDRESS_LINE}. Phone {BUSINESS.phoneDisplay}, email{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
    </LegalPage>
  );
}
