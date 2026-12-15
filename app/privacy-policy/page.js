import LegalPage from "@/components/LegalPage";
import { ADDRESS_LINE, BUSINESS } from "@/lib/site";
import { ENQUIRY_RETENTION, POLICY_UPDATED } from "@/lib/policies";

export const metadata = {
  title: "Privacy Policy",
  description: `How ${BUSINESS.legalName} collects, uses and protects the personal information you share with us.`,
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated={POLICY_UPDATED}>
      <p>
        This policy explains how {BUSINESS.legalName} (&quot;we&quot;, &quot;us&quot;), Srinagar, J&amp;K Tourism
        Department Licence No. {BUSINESS.licenceNo}, handles personal information shared through this website.
      </p>

      <h3>Information we collect</h3>
      <p>The enquiry form on this website collects:</p>
      <ul>
        <li>your name;</li>
        <li>your mobile number;</li>
        <li>your travel date, number of travellers and number of days;</li>
        <li>the package or destination you chose, if any.</li>
      </ul>
      <p>
        The form does not ask for your email address. If you email, call or WhatsApp us, we receive the details you
        choose to share, such as your email address.
      </p>

      <h3>Why we use it</h3>
      <ul>
        <li>To call or WhatsApp you about your Kashmir trip and send you a quote and itinerary.</li>
        <li>To book the hotels, houseboats and cabs you ask for.</li>
        <li>To understand which pages and advertisements lead to enquiries.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h3>Who sees it</h3>
      <ul>
        <li>Our travel team in Srinagar, who handle your enquiry.</li>
        <li>
          Hotels, houseboats and transport providers, only the details they need, and only when you book with us.
        </li>
        <li>
          Service providers that run this website for us: website hosting, and email delivery of enquiries to our
          inbox (Google Gmail).
        </li>
        <li>Authorities, where the law requires it.</li>
      </ul>

      <h3>Cookies and analytics</h3>
      <p>
        This website uses Google Tag Manager, Google Analytics and Google Ads conversion tracking, which use cookies to
        measure visits and enquiries. You can block or delete cookies in your browser settings.
      </p>

      <h3>How long we keep it</h3>
      <p>
        We keep enquiry details for {ENQUIRY_RETENTION} after your enquiry, then delete them, unless you book with us.
        If you book, we keep the booking details for as long as we need them for the trip and our records.
      </p>

      <h3>Deleting or correcting your information</h3>
      <p>
        You can ask us to show, correct or delete your information at any time. Email{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> from your own email address, or call{" "}
        {BUSINESS.phoneDisplay}, with the name and mobile number you used. We confirm when it is done.
      </p>

      <h3>Contact</h3>
      <p>
        {BUSINESS.legalName}, {ADDRESS_LINE}. Phone {BUSINESS.phoneDisplay}, email{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
    </LegalPage>
  );
}
