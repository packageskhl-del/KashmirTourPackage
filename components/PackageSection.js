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
              Explore Our <span className="hl">Best Kashmir Tour Packages</span>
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

        <p className="mt-6 text-center text-xs text-muted">
          Packages are planned from Srinagar. Flights or trains are not included unless stated in your quote. Prices shown are
          starting rates per person; your final quote depends on travel dates, group size and stay category.
        </p>
      </div>
    </section>
  );
}
