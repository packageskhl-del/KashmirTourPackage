import { FEATURED_PACKAGES } from "@/lib/packages";
import PackageCard from "./PackageCard";
import Reveal from "./Reveal";

export default function PackageSection() {
  return (
    <section id="packages" className="section-y bg-white" aria-labelledby="packages-title">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Featured Kashmir Packages</p>
            <h2 id="packages-title" className="h2 mt-3">
              Our <span className="hl">Kashmir Tour Packages</span>
            </h2>
          </div>
          <p className="lede md:max-w-sm">
            Each price includes your hotel or houseboat, breakfast &amp; dinner, a private cab and sightseeing. Change any
            stay, day or route before you book.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PACKAGES.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.06} className="flex">
              <PackageCard pkg={p} />
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-sm font-semibold text-navy">
          Final price depends on travel dates, group size and hotel category. You receive a written quote before any
          payment.
        </p>
        <p className="mt-2 text-center text-xs text-muted">
          Prices are &quot;starting from&quot; rates per person. Packages are planned from Srinagar; flights or trains are
          not included.
        </p>
      </div>
    </section>
  );
}
