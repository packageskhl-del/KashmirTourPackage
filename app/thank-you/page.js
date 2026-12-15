import { ArrowLeft, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { CallLink, WhatsAppIcon, WhatsAppLink } from "@/components/ContactLinks";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { BUSINESS, PAGE_PATH } from "@/lib/site";

export const metadata = {
  title: "Thank You",
  description: "Your Kashmir tour enquiry has been received.",
  alternates: { canonical: "/thank-you/" },
  // Only reached after sending an enquiry: keep it out of search results.
  robots: { index: false, follow: false },
};

const STEPS = [
  { icon: Clock, title: "We review your trip", text: "Our Srinagar team looks at your dates, group size and number of days." },
  { icon: Phone, title: "We call or WhatsApp you", text: "Expect a call or WhatsApp message on the mobile number you shared." },
  { icon: MapPin, title: "You get a written quote", text: "An itinerary and itemised quote before any payment, with no obligation to book." },
];

export default function ThankYouPage() {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-x flex h-16 items-center justify-between lg:h-20">
          <a href={PAGE_PATH} aria-label="Kashmir Holiday Lab, Kashmir tour packages">
            <Logo />
          </a>
          <a href={PAGE_PATH} className="btn btn-outline min-h-10 px-4">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to packages</span>
            <span className="sm:hidden">Back</span>
          </a>
        </div>
      </header>

      <main id="main" className="bg-light">
        <div className="container-x py-14 lg:py-20">
          <div className="mx-auto max-w-2xl rounded-3xl bg-white p-6 text-center shadow-[var(--shadow-card)] sm:p-10">
            <CheckCircle2 className="mx-auto size-16 text-[#1f9d55]" aria-hidden="true" />
            <h1 className="h2 mt-5">Thank you, your enquiry has been sent</h1>
            <p className="mx-auto mt-3 max-w-lg text-muted">
              We have received your Kashmir trip details. The travel team at {BUSINESS.legalName}, Srinagar (J&amp;K
              Tourism Licence No. {BUSINESS.licenceNo}), will call or WhatsApp you on the mobile number you shared, with a written quote and itinerary.
            </p>

            <ol className="mt-8 grid gap-4 text-left sm:grid-cols-3">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="rounded-2xl bg-light p-4">
                  <span className="grid size-9 place-items-center rounded-full bg-navy text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-navy">
                    <Icon className="size-4 shrink-0 text-blue" aria-hidden="true" />
                    {title}
                  </p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ol>

            <p className="mt-8 text-sm font-semibold text-navy">Want a faster reply?</p>
            <div className="mt-3 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppLink
                location="thank_you"
                message="Hi, I just sent an enquiry on your website for a Kashmir tour."
                className="btn btn-whatsapp"
              >
                <WhatsAppIcon className="size-4" />
                Chat on WhatsApp
              </WhatsAppLink>
              <CallLink location="thank_you" className="btn btn-outline">
                <Phone className="size-4" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </CallLink>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
