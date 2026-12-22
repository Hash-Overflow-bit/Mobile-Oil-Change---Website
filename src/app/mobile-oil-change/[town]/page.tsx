import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookButton from "@/components/BookButton";
import { tiers, usd } from "@/lib/pricing";
import { site } from "@/lib/site";
import { serviceWindows, towns, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import { fromPrice, siteUrl, townPath, townSlug } from "@/lib/seo";

type Params = { town: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return towns.map((t) => ({ town: townSlug(t.name) }));
}

function findTown(slug: string) {
  return towns.find((t) => townSlug(t.name) === slug);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { town: slug } = await params;
  const town = findTown(slug);
  if (!town) return {};
  const shortTitle = `Mobile Oil Change in ${town.name}, NY`;
  // Keep titles under ~62 characters so Google does not cut them off.
  const title = shortTitle.length + 3 + site.name.length <= 62 ? `${shortTitle} | ${site.name}` : shortTitle;
  const description = `Mobile full-synthetic oil change in ${town.name}, NY for BMW, Mercedes, Audi, VW and Porsche. Free wash, from $${fromPrice}. ${town.zone === "core" ? "Free travel." : `$${travelFee.extended} travel.`}`;
  return {
    title,
    description,
    alternates: { canonical: townPath(town.name) },
    openGraph: { title, description, url: townPath(town.name), type: "website", images: [{ url: "/apple-icon.png", width: 180, height: 180 }] },
    twitter: { card: "summary", title, description },
  };
}

export default async function TownPage({ params }: { params: Promise<Params> }) {
  const { town: slug } = await params;
  const town = findTown(slug);
  if (!town) notFound();

  const win = serviceWindows[town.window];
  const travel = town.zone === "core" ? "free travel" : `a $${travelFee.extended} travel fee (waived for 2+ vehicles at one address)`;
  const nearby = towns
    .filter((t) => t.name !== town.name)
    .map((t) => ({
      t,
      // Rough miles between towns (1° lat ≈ 69 mi, 1° lng ≈ 52 mi at this latitude): good enough to rank neighbours.
      dist: Math.hypot((t.lat - town.lat) * 69, (t.lng - town.lng) * 52),
    }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 6)
    .map((x) => x.t);

  const faqs = [
    {
      q: `Do you do mobile oil changes in ${town.name}?`,
      a: `Yes. We come to your home, office or fleet lot in ${town.name} with ${travel}. ${town.name} is in our ${town.zone === "core" ? `core zone (within ${zoneRadiusMiles.core} miles of our Yonkers base)` : `extended zone (${zoneRadiusMiles.core}–${zoneRadiusMiles.extended} miles from our Yonkers base)`}.`,
    },
    {
      q: `When do you visit ${town.name}?`,
      a: `${town.name} is on our ${win.label.toLowerCase()} route (${win.time}). We work ${site.hours.toLowerCase()}, and you pick your slot when you book.`,
    },
    {
      q: "What does it cost?",
      a: `Oil changes start at ${usd(fromPrice)} for a 4-cylinder European car, with OEM-approved full-synthetic oil, an OEM-spec filter and a free waterless wash. You pay after the job is done.`,
    },
    {
      q: "Which cars do you service?",
      a: "European makes such as BMW, Mercedes-Benz, Audi, Volkswagen and Porsche, plus Mercedes Sprinter diesel vans.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Mobile oil change in ${town.name}, NY`,
    serviceType: "Mobile oil change",
    url: `${siteUrl}${townPath(town.name)}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "City", name: `${town.name}, NY` },
    offers: tiers.map((t) => ({
      "@type": "Offer",
      name: t.name,
      price: t.price,
      priceCurrency: "USD",
    })),
  };

  return (
    <>
      <SiteHeader />
      <main className="bg-[#F5F7FA]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <div className="border-b border-silver-100 bg-white">
          <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="inline-block py-1 hover:text-navy-900">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/#service-area" className="inline-block py-1 hover:text-navy-900">
                    Service areas
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="font-medium text-navy-900">
                  {town.name}
                </li>
              </ol>
            </nav>
            <h1 className="mt-3 max-w-3xl text-balance text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900">
              Mobile oil change in <span className="text-gradient-blue inline-block">{town.name}, NY</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              We bring OEM-spec, full-synthetic oil changes for BMW, Mercedes, Audi, VW and Porsche to your driveway or
              office in {town.name}. Oil changes start at {usd(fromPrice)} and include a free waterless wash, with{" "}
              {travel}.
            </p>
            <div className="mt-6">
              <BookButton label={`Book in ${town.name}`} />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1360px] space-y-14 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
          <section aria-labelledby="coverage-title">
            <h2 id="coverage-title" className="text-2xl font-bold tracking-tight text-navy-900">
              Service in {town.name}
            </h2>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
              <li>
                {town.zone === "core"
                  ? `Core zone: about ${town.miles.toFixed(0)} miles from our Yonkers base, so travel is free.`
                  : `Extended zone: about ${town.miles.toFixed(0)} miles from our Yonkers base, with a $${travelFee.extended} travel fee (waived for 2+ vehicles at one address).`}
              </li>
              <li>
                Usual visit time: {win.label.toLowerCase()} ({win.time}). {site.hours}.
              </li>
              {town.zips.length > 0 && <li>ZIP codes we serve here: {town.zips.join(", ")}.</li>}
              <li>You see your price before you book and pay after the job is done.</li>
            </ul>
          </section>

          <section aria-labelledby="prices-title">
            <h2 id="prices-title" className="text-2xl font-bold tracking-tight text-navy-900">
              Oil change prices
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tiers.map((t) => (
                <li key={t.id} className="rounded-2xl bg-white p-5 shadow-sm shadow-navy-900/5">
                  <h3 className="text-lg font-bold text-navy-900">{t.name}</h3>
                  <p className="mt-1 text-2xl font-extrabold text-navy-900">{usd(t.price)}</p>
                  <p className="mt-2 text-sm text-muted">{t.oil}</p>
                  <p className="mt-2 text-sm text-muted">Fits: {t.fits}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq-title">
            <h2 id="faq-title" className="text-2xl font-bold tracking-tight text-navy-900">
              Questions from {town.name} drivers
            </h2>
            <dl className="mt-4 max-w-3xl space-y-5">
              {faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-navy-900">{f.q}</dt>
                  <dd className="mt-1 leading-relaxed text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="nearby-title">
            <h2 id="nearby-title" className="text-2xl font-bold tracking-tight text-navy-900">
              Also serving nearby
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {nearby.map((t) => (
                <li key={t.name}>
                  <Link
                    href={townPath(t.name)}
                    className="inline-flex min-h-10 items-center rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-navy-900 shadow-sm shadow-navy-900/5 hover:bg-navy-900/5"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
