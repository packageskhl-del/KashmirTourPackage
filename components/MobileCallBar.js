import { Phone } from "lucide-react";
import { CallLink, WhatsAppIcon, WhatsAppLink } from "./ContactLinks";
import EnquireLink from "./EnquireLink";

// Sticky contact bar for phones and small tablets.
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_30px_-20px_rgb(16_42_67/0.5)] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <CallLink location="mobile_bar" className="btn btn-navy min-h-12 px-2 text-[0.8125rem]">
          <Phone className="size-4" aria-hidden="true" />
          Call
        </CallLink>
        <WhatsAppLink location="mobile_bar" className="btn btn-whatsapp min-h-12 px-2 text-[0.8125rem]">
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </WhatsAppLink>
        <EnquireLink className="btn btn-accent min-h-12 px-2 text-[0.8125rem]">Free Quote</EnquireLink>
      </div>
    </div>
  );
}
