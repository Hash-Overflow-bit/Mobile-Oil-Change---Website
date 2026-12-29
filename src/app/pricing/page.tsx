import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookButton from "@/components/BookButton";
import Breadcrumb from "@/components/Breadcrumb";
import FaqList from "@/components/FaqList";
import { CtaBand, SectionHeading } from "@/components/town/TownBits";
import { addOns, discounts, extraOilPerQuart, tiers, usd } from "@/lib/pricing";
import { roadside, roadsideServices } from "@/lib/roadside";
import { travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import { siteUrl } from "@/lib/seo";
import { carServices, roadsidePath, servicePath } from "@/lib/services";
import { site } from "@/lib/site";

const path = "/pricing";
const [four, six, v8, sprinter] = tiers;
const title = `Mobile Oil Change Cost in Westchester, NY | From ${usd(four.price)}`;
const description = `European oil change at your door: ${usd(four.price)} 4-cylinder, ${usd(six.price)} 6-cylinder, ${usd(v8.price)} V8, ${usd(sprinter.price)} Sprinter diesel. Oil, filter and labor included.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description },
};

const faqs = [
  {
    q: "How much does a mobile BMW oil change cost in Westchester?",
    a: `${usd(four.price)} for a 4-cylinder BMW such as the 330i, ${usd(six.price)} for a 6-cylinder such as the X5 40i, and ${usd(v8.price)} for a V8 such as the X5 M60i. Full M cars are priced by quote.`,
  },
  {
    q: "How much does a mobile Mercedes oil change cost in Westchester?",
    a: `${usd(four.price)} for a 4-cylinder Mercedes such as the C300, ${usd(six.price)} for a 6-cylinder such as the E450, and ${usd(v8.price)} for a V8 such as the GLE 580. Sprinter diesel vans are ${usd(sprinter.price)}.`,
  },
  {
    q: "Why is a European oil change more expensive?",
    a: "The engine needs full-synthetic oil that meets the car maker's own approval, not just any synthetic, and it often holds more oil than a small domestic or Japanese engine. The filter also has to match the engine.",
  },
  {
    q: "Is there a travel fee?",
    a: `Not within ${zoneRadiusMiles.core} miles of our Yonkers base. From ${zoneRadiusMiles.core} to ${zoneRadiusMiles.extended} miles it is ${usd(travelFee.extended)}, and we waive it when we service two or more vehicles at one address.`,
  },
  {
    q: "Can the price change after I book?",
    a: `Only if the car is different from what was booked, or the engine needs more oil than the price covers. Extra oil is ${usd(extraOilPerQuart)} a quart. We check your VIN and tell you about any change before work starts.`,
  },
  {
    q: "When and how do I pay?",
    a: "Pay by cash or Zelle when the job is done, or by card online when you book. Oil changes need no deposit.",
  },
  {
    q: "Is tax included?",
    a: "No. New York State and local sales tax is added where it applies, based on where we service the car.",
  },
];

const costFactors = [
  {
    t: "How much oil the engine holds",
    d: `This is the main reason our prices step up. The 4-cylinder price covers up to ${four.quarts} quarts, the 6-cylinder up to ${six.quarts}, the V8 up to ${v8.quarts} and the Sprinter diesel up to ${sprinter.quarts}.`,
  },
  {
    t: "The approval the oil has to meet",
    d: "Each maker sets its own oil standard, such as BMW Longlife or Mercedes-Benz MB approvals. A bottle marked only \"full synthetic\" may not meet it. We match the oil to your car.",
  },
  {
    t: "What the quote leaves out",
    d: "Some low starting prices are for labor only, or for a small amount of basic oil. When you compare, ask if the oil, filter, service-light reset, travel and disposal are included. Ours covers all of these within the free travel zone.",
  },
];

const th = "px-3 py-4 text-left text-sm font-semibold text-navy-900 first:pl-5 last:pr-5 sm:px-6 sm:first:pl-8 sm:last:pr-8";
const td = "px-3 py-5 align-top first:pl-5 last:pr-5 sm:px-6 sm:first:pl-8 sm:last:pr-8";
const tableBox = "overflow-hidden rounded-3xl bg-white shadow-lg shadow-navy-900/5";

export default function PricingPage() {
  const url = `${siteUrl}${path}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Mobile European oil change in Westchester County, NY",
      serviceType: "Mobile oil change",
      url,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: { "@type": "AdministrativeArea", name: "Westchester County, NY" },
      offers: tiers.map((t) => ({
        "@type": "Offer",
        name: `${t.name} mobile oil change`,
        description: `${t.oil}. Fits ${t.fits}.`,
        price: t.price,
        priceCurrency: "USD",
        url: `${siteUrl}${site.bookHref}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Pricing", item: url },
      ],
    },
  ];

  return (
    <>
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
          <Breadcrumb current="Pricing" />
          <h1 className="mt-8 max-w-4xl text-balance text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-navy-900">
            Mobile oil change prices in <span className="text-gradient-blue inline-block pb-[0.12em]">Westchester</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {site.name} charges {usd(four.price)} for a 4-cylinder European car, {usd(six.price)} for a 6-cylinder, {usd(v8.price)} for a
            V8 and {usd(sprinter.price)} for a Mercedes Sprinter diesel. That covers the oil, filter, labor and service-light reset at
            your home or office.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <BookButton label="Book your oil change" />
            <a
              href={site.phoneHref}
              className="inline-flex h-13 items-center rounded-xl border border-silver-300 px-6 font-semibold text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
            >
              Call {site.phoneDisplay}
            </a>
          </div>
        </section>

        <section aria-labelledby="oil-title" className="bg-[#F5F7FA] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <SectionHeading id="oil-title">Oil change prices by engine</SectionHeading>
            <div className={`mt-8 ${tableBox}`}>
              <table className="w-full border-collapse">
                <thead className="border-b border-silver-300/70">
                  <tr>
                    <th scope="col" className={th}>Engine</th>
                    <th scope="col" className={th}>Oil included</th>
                    <th scope="col" className={`${th} text-right`}>Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-silver-100">
                  {tiers.map((t) => (
                    <tr key={t.id}>
                      <th scope="row" className={`${td} text-left font-normal`}>
                        <Link href={`${site.bookHref}?tier=${t.id}`} className="inline-block py-1 text-base font-bold text-navy-900 hover:text-royal-600 sm:text-lg">
                          {t.name}
                        </Link>
                        <span className="mt-1 block text-sm leading-relaxed text-muted sm:text-base">{t.fits}</span>
                      </th>
                      <td className={`${td} text-sm leading-relaxed text-muted sm:text-base`}>
                        <span className="whitespace-nowrap">Up to {t.quarts} qt</span>
                        <span className="hidden sm:inline">{t.oil.replace(`Up to ${t.quarts} qt`, "")}</span>
                      </td>
                      <td className={`${td} text-right text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl`}>{usd(t.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-20">
              <div>
                <h3 className="text-lg font-bold text-navy-900">Included with every car</h3>
                <ul className="mt-3 space-y-2 text-muted">
                  {four.included.map((i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-500" />
                      {i}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-muted">Sprinter vans get a cab and windshield wipe-down instead of the wash.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy-900">What can add to the price</h3>
                <ul className="mt-3 space-y-2 text-muted">
                  <li>Extra oil beyond the amount included: {usd(extraOilPerQuart)} a quart</li>
                  {addOns.map((a) => (
                    <li key={a.name}>
                      {a.name}: {a.price.toLowerCase()}
                    </li>
                  ))}
                  <li>Sales tax, based on where we service the car</li>
                  <li>V10 and V12 engines, full BMW M cars and the Porsche 911: by quote</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="why-title" className="mx-auto max-w-[1360px] px-4 pt-16 sm:px-6 lg:px-10 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <SectionHeading id="why-title">What sets the cost of a European oil change</SectionHeading>
            <dl className="divide-y divide-silver-100 border-y border-silver-100">
              {costFactors.map((c) => (
                <div key={c.t} className="py-5">
                  <dt className="text-lg font-bold text-navy-900">{c.t}</dt>
                  <dd className="mt-1.5 max-w-2xl leading-relaxed text-muted">{c.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="total-title" className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <SectionHeading id="total-title">What you pay with travel</SectionHeading>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Travel is free within {zoneRadiusMiles.core} miles of Yonkers and {usd(travelFee.extended)} from {zoneRadiusMiles.core} to{" "}
            {zoneRadiusMiles.extended} miles. With two or more vehicles at one address there is no travel fee, and each one is{" "}
            {usd(discounts.multiVehicle)} off. Totals are before tax.
          </p>
          <div className={`mt-8 border border-silver-100 ${tableBox}`}>
            <table className="w-full border-collapse">
              <thead className="border-b border-silver-300/70">
                <tr>
                  <th scope="col" className={th}>Engine</th>
                  <th scope="col" className={`${th} text-right`}>Within {zoneRadiusMiles.core} mi</th>
                  <th scope="col" className={`${th} text-right`}>
                    {zoneRadiusMiles.core} to {zoneRadiusMiles.extended} mi
                  </th>
                  <th scope="col" className={`${th} text-right`}>Two together</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-silver-100">
                {tiers.map((t) => (
                  <tr key={t.id}>
                    <th scope="row" className={`${td} text-left text-sm font-bold text-navy-900 sm:text-base`}>{t.name}</th>
                    <td className={`${td} text-right font-semibold text-navy-900 sm:text-lg`}>{usd(t.price)}</td>
                    <td className={`${td} text-right font-semibold text-navy-900 sm:text-lg`}>{usd(t.price + travelFee.extended)}</td>
                    <td className={`${td} text-right font-semibold text-navy-900 sm:text-lg`}>{usd(2 * (t.price - discounts.multiVehicle))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">
            &ldquo;Two together&rdquo; is the total for two vehicles of the same size. See which zone you are in on the{" "}
            <Link href="/mobile-oil-change" className="font-semibold text-royal-600 underline underline-offset-2 hover:text-navy-900">
              town list
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="roadside-title" className="bg-[#F5F7FA] py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1360px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-10">
            <div>
              <SectionHeading id="roadside-title">Roadside prices</SectionHeading>
              <p className="mt-4 leading-relaxed text-muted">
                Base prices apply within {roadside.baseRadiusMiles} miles of Yonkers. Add {usd(roadside.extendedFee)} from{" "}
                {roadside.baseRadiusMiles} to {roadside.maxRadiusMiles} miles, and {usd(roadside.afterHoursFee)} after hours or on Sunday. An
                oil change with a roadside call saves {usd(discounts.roadsideBundle)}.
              </p>
              <Link href={roadsidePath} className="mt-3 inline-flex min-h-11 items-center font-semibold text-royal-600 hover:text-navy-900">
                How roadside calls work
              </Link>
            </div>
            <div className={`self-start ${tableBox}`}>
              <table className="w-full border-collapse">
                <thead className="border-b border-silver-300/70">
                  <tr>
                    <th scope="col" className={th}>Service</th>
                    <th scope="col" className={`${th} text-right`}>Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-silver-100">
                  {roadsideServices.map((r) => (
                    <tr key={r.id}>
                      <th scope="row" className={`${td} text-left font-semibold text-navy-900`}>{r.name}</th>
                      <td className={`${td} text-right font-bold text-navy-900`}>{r.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section aria-labelledby="make-title" className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <SectionHeading id="make-title">Prices for your make</SectionHeading>
          <ul className="mt-6 flex flex-wrap gap-2">
            {carServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={servicePath(s.slug)}
                  className="inline-flex min-h-11 items-center rounded-full bg-silver-100 px-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-sky-200/50 hover:text-royal-600"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <FaqList title="Price questions" faqs={faqs} />
        <CtaBand heading={<>Know the price. Pick a time.</>} />
      </main>
      <SiteFooter />
    </>
  );
}
