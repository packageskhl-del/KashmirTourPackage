import { BUSINESS, mailLink, telLink, whatsappLink } from "@/lib/site";

export function WhatsAppIcon({ className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.42 9.42 0 0 1-1.45-5.03c0-5.21 4.25-9.45 9.48-9.45a9.43 9.43 0 0 1 9.46 9.46c0 5.21-4.25 9.45-9.46 9.45zm8.05-17.5A11.32 11.32 0 0 0 12.04.67C5.77.67.66 5.77.66 12.04c0 2 .53 3.96 1.52 5.69L.57 23.33l5.73-1.5a11.37 11.37 0 0 0 5.74 1.46h.01c6.27 0 11.38-5.1 11.38-11.37 0-3.04-1.18-5.9-3.34-8.04z" />
    </svg>
  );
}

export function WhatsAppLink({ location, message, className = "", children, ...rest }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
      data-track-location={location}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

export function CallLink({ location, className = "", children, ...rest }) {
  return (
    <a href={telLink} data-track="phone_call_click" data-track-location={location} className={className} {...rest}>
      {children ?? BUSINESS.phoneDisplay}
    </a>
  );
}

export function EmailLink({ location, className = "", children, ...rest }) {
  return (
    <a href={mailLink} data-track="email_click" data-track-location={location} className={className} {...rest}>
      {children ?? BUSINESS.email}
    </a>
  );
}
