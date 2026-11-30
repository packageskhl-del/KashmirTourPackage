// Wordmark with a mountain-and-lake monogram.
export default function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="size-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill={light ? "#ffffff" : "#102A43"} />
        <path d="M6 28 L15 15 L20 21 L25 13 L34 28Z" fill="#D6AD60" />
        <path d="M25 13 L22 17.5 L25 16.5 L28 18Z M15 15 L12.8 18.2 L15 17.4 L17 19Z" fill={light ? "#102A43" : "#ffffff"} opacity="0.9" />
        <path d="M8 31.5 Q20 28.5 32 31.5" stroke="#246B91" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.0625rem] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          Kashmir Holiday Lab
        </span>
        <span className={`mt-1 text-[0.625rem] font-bold uppercase tracking-[0.16em] ${light ? "text-gold" : "text-blue"}`}>
          Tours & Travel · Srinagar
        </span>
      </span>
    </span>
  );
}
