import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookButton from "@/components/BookButton";
import { PriceCard } from "@/components/Pricing";
import { CtaBand, Eyebrow, FactStrip, SectionHeading } from "@/components/town/TownBits";
import { tiers, usd } from "@/lib/pricing";
import { site } from "@/lib/site";
import { serviceWindows, towns, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import { breadcrumbJsonLd, faqJsonLd, fromPrice, siteUrl, townPath, townPathEs, townSlug } from "@/lib/seo";
import { carServices, roadsidePath, servicePath } from "@/lib/services";
import { townContent } from "@/lib/townContent";
import { townContentEs } from "@/lib/townContentEs";
import drivewayPhoto from "@/assets/hero/oil-change-driveway.webp";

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
  const custom = townContent[town.name];
  const description = custom
    ? `${custom.metaDescription} From $${fromPrice}.`
    : `Mobile full-synthetic oil change in ${town.name}, NY for BMW, Mercedes, Audi, VW and Porsche. Free wash, from $${fromPrice}. ${town.zone === "core" ? "Free travel." : `$${travelFee.extended} travel.`}`;
  return {
    title,
    description,
    alternates: {
      canonical: townPath(town.name),
      ...(townContentEs[town.name]
        ? { languages: { en: townPath(town.name), es: townPathEs(town.name), "x-default": townPath(town.name) } }
        : {}),
    },
    openGraph: { title, description, url: townPath(town.name), type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description },
  };
}

const visitSteps = [
  { t: "Pick your car and a time", d: "Choose your model, see the flat price, and book online. Your ZIP is checked so the travel fee is clear up front." },
  { t: "We pull up and set up", d: "We park at your driveway, office or fleet lot with the oil, the correct filter and our own tools. No trip to a shop." },
  { t: "Oil, filter, reset, wash", d: "OEM-approved full-synthetic oil, an OEM-spec filter, the service light reset and a free waterless wash, plus a visual inspection." },
  { t: "You pay afterwards", d: "Pay after the job is done. You get a digital service record for your files." },
];

export default async function TownPage({ params }: { params: Promise<Params> }) {
  const { town: slug } = await params;
  const town = findTown(slug);
  if (!town) notFound();

  const win = serviceWindows[town.window];
  const core = town.zone === "core";
  const miles = Math.round(town.miles);
  const travelText = core ? "Free" : `$${travelFee.extended}`;

  const nearby = towns
    .filter((t) => t.name !== town.name)
    .map((t) => ({
      t,
      // Rough miles between towns (1° lat ≈ 69 mi, 1° lng ≈ 52 mi at this latitude): good enough to rank neighbours.
      dist: Math.hypot((t.lat - town.lat) * 69, (t.lng - town.lng) * 52),
    }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 6);

  const local = townContent[town.name];

  const faqs = [
    ...(local?.faqs ?? []),
    {
      q: `Do you do mobile oil changes in ${town.name}?`,
      a: `Yes. We come to your home, office or fleet lot in ${town.name}. It is in our ${core ? `core zone (within ${zoneRadiusMiles.core} miles of our Yonkers base), so travel is free` : `extended zone (${zoneRadiusMiles.core}–${zoneRadiusMiles.extended} miles from our Yonkers base), so there is a $${travelFee.extended} travel fee, waived for 2 or more vehicles at one address`}.`,
    },
    {
      q: `When do you visit ${town.name}?`,
      a: `${town.name} is on our ${win.label.toLowerCase()} route, ${win.time}. We work ${site.hours.toLowerCase()}, and you choose your slot when you book.`,
    },
    {
      q: "What does it cost?",
      a: `Oil changes start at ${usd(fromPrice)} for a 4-cylinder European car, with OEM-approved full-synthetic oil, an OEM-spec filter and a free waterless wash. You see the price before you book and pay after the job is done.`,
    },
    {
      q: "Which cars do you service?",
      a: "European makes such as BMW, Mercedes-Benz, Audi, Volkswagen and Porsche, plus Mercedes Sprinter diesel vans.",
    },
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Mobile oil change in ${town.name}, NY`,
    serviceType: "Mobile oil change",
    url: `${siteUrl}${townPath(town.name)}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "City", name: `${town.name}, NY` },
    offers: tiers.map((t) => ({ "@type": "Offer", name: t.name, price: t.price, priceCurrency: "USD" })),
  };
  const jsonLd = [
    serviceJsonLd,
    faqJsonLd(faqs),
    breadcrumbJsonLd([
      { name: "Service areas", path: "/mobile-oil-change" },
      { name: town.name, path: townPath(town.name) },
    ]),
  ];

  return (
    <>
      <SiteHeader />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        {/* Hero */}
        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="inline-block py-1 hover:text-navy-900">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/mobile-oil-change" className="inline-block py-1 hover:text-navy-900">
                  Service areas
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-medium text-navy-900">
                {town.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
            <div>
              <Eyebrow>{core ? "Core zone" : "Extended zone"} · {miles === 0 ? "Our home base" : `${miles} mi from Yonkers`}</Eyebrow>
              <h1 className="mt-4 text-balance text-[clamp(2.5rem,6.2vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-navy-900">
                Mobile oil change in <span className="text-gradient-blue inline-block pb-[0.12em]">{town.name}, NY</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {site.name} brings OEM-spec full-synthetic oil to your {town.name} driveway, office or fleet lot, with a free
                waterless wash. From {usd(fromPrice)}, {core ? "with free travel" : `with $${travelFee.extended} travel`}.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <BookButton label={`Book in ${town.name}`} />
                <a
                  href="#pricing"
                  className="inline-flex h-13 items-center rounded-xl border border-silver-300 px-6 font-semibold text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
                >
                  See pricing
                </a>
              </div>
              <p className="mt-5 text-sm text-muted">
                Questions? Call{" "}
                <a href={site.phoneHref} className="font-semibold text-royal-600 hover:text-navy-900">
                  {site.phoneDisplay}
                </a>
                {townContentEs[town.name] && (
                  <>
                    {" "}
                    ·{" "}
                    <Link href={townPathEs(town.name)} hrefLang="es" lang="es" className="font-medium hover:text-navy-900">
                      Versión en español
                    </Link>
                  </>
                )}
              </p>
            </div>

            <div className="relative">
              <Image
                src={drivewayPhoto}
                alt="Technicians checking the engine of a BMW with the hood open at a customer's driveway"
                placeholder="blur"
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/3] w-full rounded-3xl object-cover object-[70%_50%] shadow-2xl shadow-navy-900/20 lg:aspect-[4/4.2]"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-xl shadow-navy-900/20 backdrop-blur sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-xs sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal-600">{town.name} route</p>
                <p className="mt-1 text-lg font-bold text-navy-900">
                  {win.label}, {win.time}
                </p>
                <p className="mt-0.5 text-sm text-muted">{site.hours}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Facts */}
        <section aria-label={`Service details for ${town.name}`} className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <FactStrip
            facts={[
              { label: "From Yonkers base", value: miles === 0 ? "Base" : `${miles} mi`, note: core ? "Core zone" : "Extended zone" },
              { label: "Travel fee", value: travelText, note: core ? `Within ${zoneRadiusMiles.core} miles` : "Waived for 2+ cars at one address" },
              { label: "Visit window", value: win.label, note: win.time },
              { label: "Oil change from", value: usd(fromPrice), note: "Flat rate, free wash included" },
            ]}
          />
        </section>

        {/* Local detail (only for towns with hand-written content) */}
        {local && (
          <section aria-labelledby="local-title" className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-6 lg:px-10 lg:pt-28">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
              <div>
                <Eyebrow>Local service</Eyebrow>
                <div className="mt-3">
                  <SectionHeading id="local-title">Mobile oil changes in {town.name}</SectionHeading>
                </div>
                <p className="mt-8 text-sm font-semibold text-navy-900">Areas we visit</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {local.areas.map((a) => (
                    <li key={a} className="rounded-full bg-silver-100 px-3.5 py-1.5 text-sm font-semibold text-navy-900">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                  {local.intro.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <dl className="mt-10 divide-y divide-silver-100 border-y border-silver-100">
                  {local.access.map((a) => (
                    <div key={a.title} className="py-5">
                      <dt className="text-lg font-bold text-navy-900">{a.title}</dt>
                      <dd className="mt-1.5 max-w-2xl leading-relaxed text-muted">{a.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        )}

        {/* How a visit works */}
        <section aria-labelledby="visit-title" className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <Eyebrow>How it works</Eyebrow>
              <div className="mt-3">
                <SectionHeading id="visit-title">What a visit in {town.name} looks like</SectionHeading>
              </div>
              {town.zips.length > 0 && (
                <div className="mt-8">
                  <p className="text-sm font-semibold text-navy-900">ZIP codes we serve here</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {town.zips.map((z) => (
                      <li key={z} className="rounded-full bg-silver-100 px-3.5 py-1.5 text-sm font-semibold tabular-nums text-navy-900">
                        {z}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <ol className="divide-y divide-silver-100 border-y border-silver-100">
              {visitSteps.map((s, i) => (
                <li key={s.t} className="grid grid-cols-[3rem_1fr] gap-4 py-6 sm:grid-cols-[4.5rem_1fr] sm:py-8">
                  {/* Decorative numeral drawn with CSS so it is not read or contrast-checked as text */}
                  <span
                    aria-hidden
                    data-n={String(i + 1).padStart(2, "0")}
                    className="text-4xl font-extrabold leading-none tracking-tight text-royal-500/30 tabular-nums before:content-[attr(data-n)] sm:text-5xl"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-navy-900 sm:text-xl">{s.t}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" aria-labelledby="prices-title" className="bg-[#F5F7FA] py-20 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <div className="mt-3">
                <SectionHeading id="prices-title">
                  Flat-rate prices in {town.name}. <span className="text-gradient-blue inline-block">No surprises.</span>
                </SectionHeading>
              </div>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Parts, labor and a free waterless wash are included. {core ? "Travel is free here." : `Travel to ${town.name} adds $${travelFee.extended}, waived for 2 or more cars at one address.`}
              </p>
            </div>
            <ul className="mx-auto mt-14 grid max-w-xl items-stretch gap-6 md:max-w-none md:grid-cols-2 xl:grid-cols-4">
              {tiers.map((tier) => (
                <PriceCard key={tier.id} tier={tier} />
              ))}
            </ul>
            <nav aria-label="Service by make" className="mt-12">
              <p className="text-sm font-semibold text-navy-900">What we do for each make</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {[
                  ...carServices.map((s) => ({ href: servicePath(s.slug), label: `${s.name} oil change` })),
                  { href: roadsidePath, label: "Roadside assistance" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-royal-600 shadow-sm shadow-navy-900/5 transition-colors hover:text-navy-900"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <div className="mt-3">
                <SectionHeading id="faq-title">Questions from {town.name} drivers</SectionHeading>
              </div>
            </div>
            <div className="divide-y divide-silver-100 border-y border-silver-100">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg
                      aria-hidden
                      viewBox="0 0 20 20"
                      className="h-5 w-5 shrink-0 text-royal-500 transition-transform group-open:rotate-45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M10 4v12M4 10h12" />
                    </svg>
                  </summary>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Nearby */}
        <section aria-labelledby="nearby-title" className="bg-[#F5F7FA] py-16 lg:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading id="nearby-title">Also serving nearby</SectionHeading>
              <Link href="/mobile-oil-change" className="font-semibold text-royal-600 hover:text-navy-900">
                All {towns.length} towns →
              </Link>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map(({ t, dist }) => (
                <li key={t.name}>
                  <Link
                    href={townPath(t.name)}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-silver-300/60 bg-white p-5 transition hover:-translate-y-0.5 hover:border-royal-500/50 hover:shadow-lg hover:shadow-navy-900/5"
                  >
                    <span>
                      <span className="block text-lg font-bold text-navy-900">{t.name}</span>
                      <span className="mt-0.5 block text-sm text-muted">
                        ≈ {Math.max(1, Math.round(dist))} mi from {town.name} · {t.zone === "core" ? "Free travel" : `$${travelFee.extended} travel`}
                      </span>
                    </span>
                    <span aria-hidden className="text-royal-500 transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="pt-20 lg:pt-28">
          <CtaBand heading={<>Ready for a fresh oil change in {town.name}?</>} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
