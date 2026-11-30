import { HelpCircle, Phone, Plus } from "lucide-react";
import { FAQS } from "@/lib/content";
import { CallLink, WhatsAppIcon, WhatsAppLink } from "./ContactLinks";
import Reveal from "./Reveal";

// Native <details> accordion: interactive, keyboard accessible and needs no JavaScript.
export default function FAQSection() {
  return (
    <section id="faqs" className="section-y bg-white" aria-labelledby="faq-title">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="h2 mt-3">
            Kashmir Tour Package <span className="hl">FAQs</span>
          </h2>
          <p className="lede mt-4">Answers to the questions travellers ask us most often.</p>

          <div className="mt-7 rounded-2xl bg-navy p-6 text-white">
            <HelpCircle className="size-8 text-gold" aria-hidden="true" />
            <p className="font-display mt-3 text-lg font-extrabold">Still have a question?</p>
            <p className="mt-1 text-sm text-white/70">Our Srinagar team is happy to help you plan.</p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <CallLink location="faq" className="btn btn-gold">
                <Phone className="size-4" aria-hidden="true" />
                Call Now
              </CallLink>
              <WhatsAppLink location="faq" className="btn btn-whatsapp">
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <details
              key={f.q}
              id={i === 1 ? "faq-cost" : undefined}
              className="faq group scroll-mt-28 rounded-2xl border border-line bg-white px-5 transition-shadow sm:px-6"
              open={i === 0}
            >
              <summary className="flex items-center justify-between gap-4 py-4 text-left">
                <h3 className="font-display text-[0.9875rem] font-bold leading-snug text-navy sm:text-base">{f.q}</h3>
                <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full border border-blue/30 text-blue">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="pb-5 pr-2 text-sm leading-relaxed text-muted sm:pr-12">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
