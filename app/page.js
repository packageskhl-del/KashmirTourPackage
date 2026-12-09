import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PackageSection from "@/components/PackageSection";
import TrustSection from "@/components/TrustSection";
import HowItWorks from "@/components/HowItWorks";
import ItinerarySection from "@/components/ItinerarySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import SEOKeywords from "@/components/SEOKeywords";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileCallBar from "@/components/MobileCallBar";
import { faqSchema, landingMetadata, toJsonLd, travelAgencySchema, websiteSchema } from "@/lib/seo";

export const metadata = landingMetadata();

// The landing page is the home page: packages.kashmirholidaylab.com/
export default function HomePage() {
  const schemas = [websiteSchema(), travelAgencySchema(), faqSchema()];

  return (
    <>
      {schemas.map((s) => (
        <script key={s["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(s) }} />
      ))}
      <Header />
      <main id="main">
        <HeroSection />
        <PackageSection />
        <TrustSection />
        <HowItWorks />
        <ItinerarySection />
        <TestimonialsSection />
        <FAQSection />
        <SEOKeywords />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileCallBar />
    </>
  );
}
