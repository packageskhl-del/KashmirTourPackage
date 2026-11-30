"use client";

import { useEffect } from "react";
import { trackFromElement } from "@/lib/tracking";

// One delegated listener for every call / WhatsApp / email link on the page, so
// those links stay server-rendered. Mark links with data-track and data-track-location.
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target instanceof Element ? e.target.closest("[data-track]") : null;
      if (el) trackFromElement(el);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
