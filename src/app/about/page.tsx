import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookButton from "@/components/BookButton";
import Breadcrumb from "@/components/Breadcrumb";
import FaqList from "@/components/FaqList";
import { CtaBand, SectionHeading } from "@/components/town/TownBits";
import { usd } from "@/lib/pricing";
import { towns, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import { fromPrice, siteUrl } from "@/lib/seo";
import { carServices, roadsidePath, servicePath } from "@/lib/services";
import { site } from "@/lib/site";
import technician from "@/assets/trust/technician-engine.webp";

const path = "/about";
const title = "About Quick Mobile Euro Lube | European Cars Only";
const description =
  "Quick Mobile Euro Lube is a mobile oil change service in Westchester County, NY that works only on European cars. Based in Yonkers, open daily.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description },
};

const facts = [
  { k: "What we do", v: "Full-synthetic oil changes at your home, office or fleet lot, plus roadside help" },
  { k: "Cars", v: "BMW, Mercedes-Benz, Audi, Volkswagen, Porsche and Mercedes Sprinter diesel vans" },
  { k: "Where", v: `${towns.length} towns in Westchester County, NY, from our base in Yonkers` },
  { k: "Hours", v: "Monday to Sunday, 8 AM to 6 PM" },
  { k: "Price", v: `From ${usd(fromPrice)}. Travel is free within ${zoneRadiusMiles.core} miles of Yonkers, then ${usd(travelFee.extended)} up to ${zoneRadiusMiles.extended} miles` },
  { k: "Insurance", v: "Fully insured, with commercial general liability coverage" },
  { k: "Company", v: `${site.name} is a trade name of ${site.legalName}` },
];

const method = [
  {
    t: "The oil is matched to your VIN",
    d: "European makers approve oils by name or number, such as BMW Longlife-01, MB 229.5 or VW 508 00. We look up the one for your engine before the visit and bring that oil.",
  },
  {
    t: "The filter and the reset are part of the job",
    d: "Every oil change includes a filter that meets the maker's specification and a reset of the oil service reminder, where the car supports it.",
  },
  {
    t: "You get a written record",
    d: "After the visit we send a digital service record with the date, mileage, oil specification and filter. Keep it with your warranty papers.",
  },
  {
    t: "The old oil leaves with us",
    d: "Used oil and the old filter are sealed, taken away and delivered to a licensed recycling facility.",
  },
];

const faqs = [
  {
    q: "Is there a mobile oil change in Westchester just for European cars?",
    a: `Yes. ${site.name} does mobile oil changes only for European cars: BMW, Mercedes-Benz, Audi, Volkswagen, Porsche and Mercedes Sprinter diesel vans. We come to ${towns.length} towns in Westchester County from our base in Yonkers.`,
  },
  {
    q: "Do you work on Japanese or American cars?",
    a: "Not for oil changes. We carry the oils, filters and reset tools for European cars, so that is what we stick to.",
  },
  {
    q: "Can you reset the service light?",
    a: "Yes. The oil service reminder reset is included in every oil change, where the car supports it. We do not diagnose or clear other warning lights.",
  },
  {
    q: "Can you do the oil change in my building's garage or lot?",
    a: "Yes, if you have permission from the building or HOA and there is a level, hard surface with safe space around the car. We cannot work on a public street.",
  },
  {
    q: "Do I have to be there?",
    a: "Not for the whole visit. We need the keys, access to the car and someone we can reach by phone.",
  },
  {
    q: "Do you do repairs?",
    a: "No. We do oil changes, filters, wiper blades and roadside help such as jump-starts and battery replacement. Each oil change includes a visual inspection, so you know if something needs a shop.",
  },
];

export default function AboutPage() {
  const url = `${siteUrl}${path}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: title,
      url,
      description,
      mainEntity: { "@id": `${siteUrl}/#business` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "About", item: url },
      ],
    },
  ];

  return (
    <>
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        <section className="mx-auto max-w-[1360px] px-4 pb-16 pt-8 sm:px-6 lg:px-10 lg:pb-24 lg:pt-12">
          <Breadcrumb current="About" />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div>
              <h1 className="text-balance text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-navy-900">
                We only do <span className="text-gradient-blue inline-block pb-[0.12em]">European cars.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {site.name} is a mobile oil change service for European cars in Westchester County, New York. We come to your home, office
                or fleet lot with the oil and filter your engine calls for, and you pay after the job.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <BookButton label={`Book from ${usd(fromPrice)}`} />
                <Link
                  href="/pricing"
                  className="inline-flex h-13 items-center rounded-xl border border-silver-300 px-6 font-semibold text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
                >
                  See all prices
                </Link>
              </div>
            </div>
            <Image
              src={technician}
              alt="Technician leaning into an engine bay with a work light"
              placeholder="blur"
              priority
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl shadow-navy-900/20 lg:aspect-square"
            />
          </div>
        </section>

        <section aria-labelledby="facts-title" className="bg-[#F5F7FA] py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1360px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-10">
            <SectionHeading id="facts-title">The short version</SectionHeading>
            <dl className="divide-y divide-silver-300/60 border-y border-silver-300/60">
              {facts.map((f) => (
                <div key={f.k} className="grid gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="font-bold text-navy-900">{f.k}</dt>
                  <dd className="leading-relaxed text-muted">{f.v}</dd>
                </div>
              ))}
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-bold text-navy-900">Contact</dt>
                <dd className="text-muted">
                  <a href={site.phoneHref} className="inline-block py-1 font-semibold text-royal-600 hover:text-navy-900">
                    {site.phoneDisplay}
                  </a>
                  <br />
                  <a href={`mailto:${site.email}`} className="inline-block break-all py-1 font-semibold text-royal-600 hover:text-navy-900">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section aria-labelledby="method-title" className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <SectionHeading id="method-title">Why one kind of car</SectionHeading>
              <p className="mt-5 leading-relaxed text-muted">
                Two bottles of 5W-30 can look the same, and only one may be approved for your engine. Working on a few makes means we bring
                the right one.
              </p>
            </div>
            <dl className="divide-y divide-silver-100 border-y border-silver-100">
              {method.map((m) => (
                <div key={m.t} className="py-5">
                  <dt className="text-lg font-bold text-navy-900">{m.t}</dt>
                  <dd className="mt-1.5 max-w-2xl leading-relaxed text-muted">{m.d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-12 text-sm font-semibold text-navy-900">Prices and models by make</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[...carServices.map((s) => ({ label: s.name, href: servicePath(s.slug) })), { label: "Roadside help", href: roadsidePath }, { label: `All ${towns.length} towns`, href: "/mobile-oil-change" }].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full bg-silver-100 px-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-sky-200/50 hover:text-royal-600"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <FaqList title="Good to know" faqs={faqs} />
        <CtaBand heading={<>Your car, your driveway, the right oil.</>} />
      </main>
      <SiteFooter />
    </>
  );
}
