"use client";

import { openQuote } from "@/lib/prefill";

// Opens the quote modal prefilled with `interest`. Without JavaScript it is a plain
// link to the contact form, so it always works.
export default function EnquireLink({ interest = "", title = "", className = "", children, ...rest }) {
  return (
    <a
      href="#contact-form"
      onClick={(e) => {
        e.preventDefault();
        openQuote({ interest, title });
      }}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
