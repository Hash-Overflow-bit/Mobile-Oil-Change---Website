import { travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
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
      </div>
    </section>
  );
}
