import LegalPage from "@/components/LegalPage";
import { ADDRESS_LINE, BUSINESS } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How Kashmir Holiday Lab collects, uses and protects the personal information you share with us.",
  alternates: { canonical: "/privacy-policy/" },
};

// Review this policy with your own adviser before publishing.
export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="29 November 2026">
      <p>
        This policy explains how {BUSINESS.name} (&quot;we&quot;, &quot;us&quot;) handles personal information shared
        through this website.
      </p>
      <h3>Information we collect</h3>
      <p>
        When you send an enquiry we collect your name, mobile number, travel date, number of travellers, number of
        days and, if you choose one, the destination or package you are interested in. If you contact us by phone, WhatsApp or email, we receive the details you choose to share.
      </p>
      <h3>How we use it</h3>
      <ul>
        <li>To contact you about your Kashmir trip and prepare an itinerary and quote.</li>
        <li>To make hotel, houseboat and transport arrangements you have asked for.</li>
        <li>To understand which pages and advertisements lead to enquiries.</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h3>Cookies and analytics</h3>
      <p>
        This website may use Google Tag Manager, Google Analytics and Google Ads conversion tracking, which use cookies to
        measure visits and enquiries. You can control cookies in your browser settings.
      </p>
      <h3>Sharing</h3>
      <p>
        We share only the details needed with hotels, houseboats and transport providers involved in your booking, or
        where required by law.
      </p>
      <h3>Your choices</h3>
      <p>
        You can ask us to access, correct or delete your information at any time by emailing{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
      <h3>Contact</h3>
      <p>
        {BUSINESS.name}, {ADDRESS_LINE}. Phone {BUSINESS.phoneDisplay}.
      </p>
    </LegalPage>
  );
}
