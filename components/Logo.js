import Image from "next/image";
import logo from "@/public/images/logo.webp";

// Brand logo (public/images/logo.webp, transparent background, dark lettering).
// On dark backgrounds (`light`) it sits on a white badge so the lettering stays readable.
export default function Logo({ light = false }) {
  const img = (
    <Image
      src={logo}
      alt="Kashmir Holiday Lab"
      priority={!light}
      sizes="(min-width: 1024px) 122px, 105px"
      className="h-[3.25rem] w-auto lg:h-[3.75rem]"
    />
  );

  if (!light) return <span className="flex items-center">{img}</span>;
  return <span className="inline-flex items-center rounded-2xl bg-white px-3 py-2">{img}</span>;
}
