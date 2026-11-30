import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

// Server component. If the photo exists in /public it renders an optimised
// next/image; otherwise it renders a styled, image-free placeholder (mountain
// silhouettes) so the page never shows a broken image.
//
// TO ADD A PHOTO: put the file at the `src` path inside /public
// (e.g. public/images/gulmarg.webp or public/images/packages/winter.webp) and
// rebuild. Nothing else needs to change.

function fileExists(src) {
  if (!src) return false;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
}

const TONES = {
  winter: { sky: ["#dcebf5", "#a9c9de"], ridges: ["#c3d9e8", "#8fb3cc", "#5e8bab"], snow: true },
  lake: { sky: ["#cfe4ef", "#6fa3c2"], ridges: ["#5d93b4", "#3f7899", "#246b91"], snow: true },
  meadow: { sky: ["#e2efe6", "#a9cdb6"], ridges: ["#8dbb9d", "#5f9a77", "#3d7a58"], snow: false },
  rose: { sky: ["#f8e6dc", "#e8b9a6"], ridges: ["#d79f8d", "#b9786a", "#8f5551"], snow: true },
  gold: { sky: ["#f6ead1", "#e2c48c"], ridges: ["#d2ac6a", "#a98145", "#7a5a2c"], snow: false },
  night: { sky: ["#244a6a", "#102a43"], ridges: ["#1e4262", "#163552", "#0d2438"], snow: true },
};

export default function ImagePlaceholder({
  src,
  alt = "",
  label,
  className = "",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  tone = "winter",
}) {
  const pos = /(^|\s)(absolute|fixed)(\s|$)/.test(className) ? "" : "relative";

  if (fileExists(src)) {
    return (
      <div className={`${pos} overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }

  const t = TONES[tone] || TONES.winter;

  return (
    <div
      className={`${pos} overflow-hidden ${className}`}
      style={{ background: `linear-gradient(180deg, ${t.sky[0]} 0%, ${t.sky[1]} 100%)` }}
      role="img"
      aria-label={alt || label || "Photograph coming soon"}
      data-image-slot={src}
    >
      {/* IMAGE SLOT: add the photograph at /public{src} */}
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden="true">
        <circle cx="300" cy="80" r="22" fill="#fff" opacity="0.55" />
        <path d="M0 200 L60 150 L100 172 L160 100 L210 150 L250 122 L300 170 L350 132 L400 165 V300 H0Z" fill={t.ridges[0]} />
        {t.snow && (
          <path d="M160 100 L142 122 L152 120 L160 128 L168 119 L180 124Z M350 132 L338 146 L346 145 L352 151 L358 144 L364 147Z" fill="#fff" opacity="0.8" />
        )}
        <path d="M0 232 L80 190 L140 214 L210 176 L272 210 L330 186 L400 216 V300 H0Z" fill={t.ridges[1]} />
        <path d="M0 266 L95 238 L180 258 L262 232 L338 254 L400 240 V300 H0Z" fill={t.ridges[2]} />
        {/* pine trees */}
        <g fill={t.ridges[2]}>
          <path d="M40 252 l10 -30 l10 30z M58 256 l8 -24 l8 24z M352 248 l9 -28 l9 28z M368 252 l7 -20 l7 20z" />
        </g>
      </svg>
      {label && (
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/70 px-2.5 py-1 text-[0.625rem] font-semibold text-navy/60 backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}
