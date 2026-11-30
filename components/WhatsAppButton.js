import { Phone } from "lucide-react";
import { CallLink, WhatsAppIcon, WhatsAppLink } from "./ContactLinks";

// Floating contact buttons on desktop (mobile uses the sticky bottom bar).
export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 lg:flex">
      <CallLink
        location="floating_call"
        aria-label="Call Kashmir Holiday Lab"
        className="grid size-14 place-items-center rounded-full bg-blue text-white shadow-[0_12px_30px_-8px_rgb(10_29_48/0.6)] transition-transform hover:scale-105"
      >
        <Phone className="size-6" aria-hidden="true" />
      </CallLink>
      <WhatsAppLink
        location="floating_button"
        aria-label="Chat with Kashmir Holiday Lab on WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-[#1f9d55] text-white shadow-[0_12px_30px_-8px_rgb(10_29_48/0.6)] transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </WhatsAppLink>
    </div>
  );
}
