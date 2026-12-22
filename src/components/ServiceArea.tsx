import Link from "next/link";
import { towns, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import { townPath } from "@/lib/seo";
import { roadside } from "@/lib/roadside";
import ServiceAreaExplorer from "@/components/ServiceAreaExplorer";

export default function ServiceArea() {
  return (
    <section id="service-area" aria-labelledby="service-area-title" className="bg-[#F5F7FA] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">Service area</p>
          <h2
            id="service-area-title"
            className="mt-3 text-balance text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900"
          >
            We come to you <span className="text-gradient-blue inline-block">across Westchester.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Based in Yonkers. Oil changes: free travel within {zoneRadiusMiles.core} miles, ${travelFee.extended} for{" "}
            {zoneRadiusMiles.core}–{zoneRadiusMiles.extended} miles (waived for 2+ cars at the same address). Roadside:
            base price within {roadside.baseRadiusMiles} miles.
          </p>
        </div>

        <ServiceAreaExplorer />

        <nav aria-label="Mobile oil change by town" className="mt-14">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-900">Mobile oil change by town</h3>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {towns.map((t) => (
              <li key={t.name}>
                <Link
                  href={townPath(t.name)}
                  className="inline-flex min-h-11 items-center rounded-full bg-white px-4 font-semibold text-royal-600 shadow-sm shadow-navy-900/5 transition-colors hover:bg-navy-900/5 hover:text-navy-900"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
