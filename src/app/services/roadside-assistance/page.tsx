import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Roadside from "@/components/Roadside";
import FaqList from "@/components/FaqList";
import { SectionHeading } from "@/components/town/TownBits";
import { discounts } from "@/lib/pricing";
import { roadside, roadsideReach, roadsideServices } from "@/lib/roadside";
import { towns } from "@/lib/serviceArea";
import { siteUrl, townPath } from "@/lib/seo";
import { roadsidePath } from "@/lib/services";
import { site } from "@/lib/site";

const title = "Roadside Assistance in Yonkers & Westchester | From $75";
const description =
  "Jump-start $75, flat tire, fuel delivery or lockout $85, and battery replacement in Yonkers and southern Westchester. Call (914) 510-7716.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: roadsidePath },
  openGraph: { title, description, url: roadsidePath, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description },
};

const faqs = [
  {
    q: "What do I need to tell you when I call?",
    a: "Where the car is, what it is (make, model, year) and what happened. A pin or a photo by text or WhatsApp helps us find you faster. If you are on a highway, stay somewhere safe, away from traffic.",
  },
  {
    q: "How much is a jump-start in Yonkers?",
    a: `$75 within ${roadside.baseRadiusMiles} miles of Yonkers, with a battery and alternator check. It is $${roadside.extendedFee} more from ${roadside.baseRadiusMiles} to ${roadside.maxRadiusMiles} miles, and $${roadside.afterHoursFee} more after hours or on Sunday.`,
  },
  {
    q: "Why is there a deposit?",
    a: `We ask for $${roadside.deposit} by Zelle before we set off. It comes off your total, and you get it back if you cancel before we leave.`,
  },
  {
    q: "What do you need for a lockout?",
    a: "Photo ID and proof that the car is yours or that you are allowed to open it. We check before we open the vehicle.",
  },
  {
    q: "Do you tow?",
    a: "No. We fix what can be fixed on the spot. If the car needs a tow, you will need a tow company.",
  },
  {
    q: "Can I add an oil change to a roadside call?",
    a: `Yes, for European cars, and you save $${discounts.roadsideBundle} on the oil change and roadside call together. Ask when you call.`,
  },
];

export default function RoadsidePage() {
  const near = towns.filter((t) => roadsideReach(t.miles).status === "base");
  const far = towns.filter((t) => roadsideReach(t.miles).status === "extended");
  const url = `${siteUrl}${roadsidePath}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Roadside assistance in Yonkers and southern Westchester",
      serviceType: "Roadside assistance",
      url,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: [...near, ...far].map((t) => ({ "@type": "City", name: `${t.name}, NY` })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Roadside services",
        itemListElement: roadsideServices.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.scope } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Roadside assistance", item: url },
      ],
    },
  ];

  return (
    <>
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="inline-block py-1 hover:text-navy-900">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-medium text-navy-900">
                Roadside assistance
              </li>
            </ol>
          </nav>
          <h1 className="mt-8 max-w-4xl text-balance text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-navy-900">
            Roadside assistance in <span className="text-gradient-blue inline-block">Yonkers and Westchester</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Prices are listed below, so you know the cost before you call. No membership needed. We bring the jump pack, jack, fuel or
            lockout tools to where the car is.
          </p>
          <a
            href={site.phoneHref}
            className="btn-shine mt-8 inline-flex h-14 items-center rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-royal-600 px-7 text-lg font-semibold text-white shadow-xl shadow-royal-600/25"
          >
            Call {site.phoneDisplay}
          </a>
        </section>

        <Roadside />

        <section aria-labelledby="reach-title" className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <SectionHeading id="reach-title">How far we go</SectionHeading>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-20">
            {[
              { h: "Base price", p: `Within ${roadside.baseRadiusMiles} miles of Yonkers.`, list: near },
              { h: `Base price + $${roadside.extendedFee}`, p: `${roadside.baseRadiusMiles} to ${roadside.maxRadiusMiles} miles. Farther than that, call for a quote.`, list: far },
            ].map((g) => (
              <div key={g.h}>
                <h3 className="text-xl font-bold text-navy-900">{g.h}</h3>
                <p className="mt-1 text-muted">{g.p}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.list.map((t) => (
                    <li key={t.name}>
                      <Link
                        href={townPath(t.name)}
                        className="inline-flex min-h-11 items-center rounded-full bg-silver-100 px-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-sky-200/50 hover:text-royal-600"
                      >
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <FaqList title="Before you call" faqs={faqs} />
      </main>
      <SiteFooter />
    </>
  );
}
