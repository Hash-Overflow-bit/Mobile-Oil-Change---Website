import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookButton from "@/components/BookButton";
import ZipChecker from "@/components/ZipChecker";
import { CtaBand, Eyebrow, SectionHeading } from "@/components/town/TownBits";
import { usd } from "@/lib/pricing";
import { site } from "@/lib/site";
import { serviceWindows, towns, travelFee, zoneRadiusMiles, type ServiceWindow } from "@/lib/serviceArea";
import { breadcrumbJsonLd, fromPrice, townPath } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Mobile Oil Change Service Areas in Westchester | Quick Mobile Euro Lube",
  description: `Mobile oil change in ${towns.length} Westchester towns, from Yonkers to Croton-on-Hudson. Free travel within ${zoneRadiusMiles.core} miles. Find your town and book.`,
  alternates: { canonical: "/mobile-oil-change" },
};

const routes: { id: ServiceWindow; area: string }[] = [
  { id: "morning", area: "South and west of Yonkers" },
  { id: "midday", area: "River towns, central and north" },
  { id: "afternoon", area: "Sound shore and east" },
];

export default function ServiceAreasPage() {
  const coreCount = towns.filter((t) => t.zone === "core").length;

  return (
    <>
      <SiteHeader />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd([{ name: "Service areas", path: "/mobile-oil-change" }])).replace(/</g, "\\u003c"),
          }}
        />
        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="inline-block py-1 hover:text-navy-900">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-medium text-navy-900">
                Service areas
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div>
              <Eyebrow>Service areas</Eyebrow>
              <h1 className="mt-4 text-balance text-[clamp(2.5rem,6.2vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-navy-900">
                Mobile oil change <span className="text-gradient-blue inline-block pb-[0.12em]">across Westchester</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {towns.length} towns across Westchester, all within {zoneRadiusMiles.extended} miles of our Yonkers base.{" "}
                {coreCount} of them are inside {zoneRadiusMiles.core} miles, so travel is free. Oil changes start at {usd(fromPrice)}.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <BookButton />
                <a
                  href={site.phoneHref}
                  className="inline-flex h-13 items-center rounded-xl border border-silver-300 px-6 font-semibold text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
                >
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
            <ZipChecker />
          </div>
        </section>

        <section aria-label="Towns by daily route" className="bg-[#F5F7FA] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] space-y-16 px-4 sm:px-6 lg:space-y-24 lg:px-10">
            {routes.map((r) => {
              const w = serviceWindows[r.id];
              const group = towns.filter((t) => t.window === r.id);
              return (
                <div key={r.id} className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:gap-14">
                  <div className="lg:sticky lg:top-28 lg:self-start">
                    <Eyebrow>{w.time}</Eyebrow>
                    <div className="mt-3">
                      <SectionHeading id={`route-${r.id}`}>{w.label} route</SectionHeading>
                    </div>
                    <p className="mt-3 text-muted">
                      {r.area}. {group.length} towns.
                    </p>
                  </div>
                  <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {group.map((t) => (
                      <li key={t.name}>
                        <Link
                          href={townPath(t.name)}
                          className="group flex h-full flex-col justify-between rounded-2xl border border-silver-300/60 bg-white p-5 transition hover:-translate-y-0.5 hover:border-royal-500/50 hover:shadow-lg hover:shadow-navy-900/5"
                        >
                          <span className="flex items-start justify-between gap-3">
                            <span className="text-lg font-bold text-navy-900">{t.name}</span>
                            <span aria-hidden className="text-royal-500 transition-transform group-hover:translate-x-1">
                              →
                            </span>
                          </span>
                          <span className="mt-4 block">
                            <span
                              className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                                t.zone === "core" ? "bg-navy-900 text-white" : "bg-sky-200/50 text-royal-600"
                              }`}
                            >
                              {t.zone === "core" ? "Free travel" : `+$${travelFee.extended} travel`}
                            </span>
                            <span className="mt-2 block text-sm text-muted">
                              {t.miles < 0.5 ? "Our home base" : `${Math.round(t.miles)} mi`}{t.zips.length > 0 ? ` · ${t.zips.slice(0, 3).join(", ")}${t.zips.length > 3 ? "…" : ""}` : ""}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <div className="pt-20 lg:pt-28">
          <CtaBand heading={<>Don&apos;t see your town? Call us.</>} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
