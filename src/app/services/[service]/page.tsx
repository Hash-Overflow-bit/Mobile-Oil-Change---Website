import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookButton from "@/components/BookButton";
import FaqList from "@/components/FaqList";
import { CtaBand, SectionHeading } from "@/components/town/TownBits";
import { discounts, extraOilPerQuart, tiers, usd } from "@/lib/pricing";
import { site } from "@/lib/site";
import { towns, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import { siteUrl, townPath } from "@/lib/seo";
import { carServices, servicePath } from "@/lib/services";
import engineBay from "@/assets/hero/engine-bay.webp";
import pouring from "@/assets/trust/pouring-oil.webp";
import technician from "@/assets/trust/technician-engine.webp";
import underbody from "@/assets/trust/underbody-check.webp";

type Params = { service: string };

const photos = { engineBay, pouring, technician, underbody };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return carServices.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { service: slug } = await params;
  const s = carServices.find((x) => x.slug === slug);
  if (!s) return {};
  const url = servicePath(s.slug);
  return {
    title: s.title,
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: s.title, description: s.metaDescription, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: s.title, description: s.metaDescription },
  };
}

/** Visit total before tax. Two or more cars: a discount on each and no travel fee. */
function visitTotal(tierIds: string[], extendedTravel = false) {
  const prices = tierIds.map((id) => {
    const tier = tiers.find((t) => t.id === id);
    if (!tier) throw new Error(`Unknown tier ${id}`);
    return tier.price;
  });
  const base = prices.reduce((a, b) => a + b, 0);
  if (prices.length > 1) {
    const off = discounts.multiVehicle * prices.length;
    return { total: base - off, sum: `${prices.map(usd).join(" + ")} − ${usd(off)}` };
  }
  return extendedTravel ? { total: base + travelFee.extended, sum: `${usd(base)} + ${usd(travelFee.extended)} travel` } : { total: base, sum: "" };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { service: slug } = await params;
  const s = carServices.find((x) => x.slug === slug);
  if (!s) notFound();

  const rows = s.models.map((m) => {
    const tier = tiers.find((t) => t.id === m.tierId);
    if (!tier) throw new Error(`Unknown tier ${m.tierId} on ${s.slug}`);
    return { ...m, tier };
  });
  const from = Math.min(...rows.map((r) => r.tier.price));
  const included = rows[0].tier.included;
  // One plain sentence that answers "how much is it?" on its own.
  const priceParts = rows.map((r) => (rows.length === 1 ? `${usd(r.tier.price)} flat` : `${usd(r.tier.price)} for a ${r.tierId === "euro-4-cyl" ? "4-cylinder" : r.tierId === "euro-6-cyl" ? "6-cylinder" : "V8"}`));
  const priceAnswer = `A mobile ${s.name} oil change in Westchester costs ${priceParts.length > 1 ? `${priceParts.slice(0, -1).join(", ")} and ${priceParts.at(-1)}` : priceParts[0]}, with oil, filter, labor and the service-light reset included.`;
  const url = `${siteUrl}${servicePath(s.slug)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Mobile ${s.name} oil change in Westchester, NY`,
      serviceType: `${s.name} oil change`,
      url,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: { "@type": "AdministrativeArea", name: "Westchester County, NY" },
      offers: rows.map((r) => ({ "@type": "Offer", name: r.tier.name, price: r.tier.price, priceCurrency: "USD" })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: `${s.name} oil change`, item: url },
      ],
    },
  ];

  return (
    <>
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Hero */}
        <section className="mx-auto max-w-[1360px] px-4 pb-16 pt-8 sm:px-6 lg:px-10 lg:pb-24 lg:pt-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="inline-block py-1 hover:text-navy-900">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-medium text-navy-900">
                {s.name} oil change
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div>
              <h1 className="text-balance text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-navy-900">
                <span className="mb-4 block text-base font-semibold leading-snug tracking-normal text-royal-600 sm:text-lg">
                  Mobile {s.name} service in Westchester, NY
                </span>{" "}
                {s.h1[0]} <span className="text-gradient-blue inline-block pb-[0.12em]">{s.h1[1]}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{s.lead}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <BookButton label={`Book from ${usd(from)}`} />
                <a
                  href={site.phoneHref}
                  className="inline-flex h-13 items-center rounded-xl border border-silver-300 px-6 font-semibold text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
                >
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
            <Image
              src={photos[s.photo]}
              alt={s.photoAlt}
              placeholder="blur"
              priority
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl shadow-navy-900/20 lg:aspect-square"
            />
          </div>
        </section>

        {/* Price by model */}
        <section aria-labelledby="price-title" className="bg-[#F5F7FA] py-20 lg:py-28">
          <div className="mx-auto grid max-w-[1360px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-10">
            <div>
              <SectionHeading id="price-title">Find your {s.name}, see your price</SectionHeading>
              <p className="mt-5 text-lg font-medium leading-relaxed text-navy-900">{priceAnswer}</p>
              <p className="mt-4 leading-relaxed text-muted">{s.modelsNote}</p>
              <p className="mt-4 leading-relaxed text-muted">
                Travel is free within {zoneRadiusMiles.core} miles of Yonkers and ${travelFee.extended} for {zoneRadiusMiles.core} to{" "}
                {zoneRadiusMiles.extended} miles. Two or more cars at one address: ${discounts.multiVehicle} off each and no travel fee. Sales
                tax is extra.
              </p>
            </div>
            <div>
              <ul className="overflow-hidden rounded-3xl bg-white shadow-lg shadow-navy-900/5">
                {rows.map((r) => (
                  <li key={r.tierId} className="border-b border-silver-100 last:border-0">
                    <Link
                      href={`${site.bookHref}?tier=${r.tierId}`}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 p-6 transition-colors hover:bg-sky-200/20 sm:p-7"
                    >
                      <span className="text-lg font-bold text-navy-900">{r.tier.name}</span>
                      <span className="text-3xl font-extrabold tracking-tight text-navy-900">{usd(r.tier.price)}</span>
                      <span className="leading-relaxed text-muted">{r.models}</span>
                      <span className="text-sm font-semibold text-royal-600 group-hover:text-navy-900">Book this</span>
                      <span className="col-span-2 text-sm text-muted">{r.tier.oil}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-semibold text-navy-900">Included every time</p>
              <ul className="mt-3 grid gap-x-8 gap-y-2 text-muted sm:grid-cols-2">
                {included.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-500" />
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">If your engine needs more oil than the price covers, extra oil is {usd(extraOilPerQuart)} a quart.</p>
            </div>
          </div>
        </section>

        {/* Worked totals */}
        {s.cost && (
          <section aria-labelledby="cost-title" className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-6 lg:px-10 lg:pt-28">
            <SectionHeading id="cost-title">{s.cost.title}</SectionHeading>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted sm:text-lg">{s.cost.intro}</p>
            <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
              <dl className="divide-y divide-silver-100 self-start border-y border-silver-100">
                {s.cost.examples.map((e) => {
                  const { total, sum } = visitTotal(e.tierIds, e.extendedTravel);
                  return (
                    <div key={e.label + e.where} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 py-5">
                      <dt>
                        <span className="block text-lg font-bold text-navy-900">{e.label}</span>
                        <span className="mt-1 block leading-relaxed text-muted">{e.where}</span>
                      </dt>
                      <dd className="text-right">
                        <span className="block text-2xl font-extrabold tracking-tight text-navy-900">{usd(total)}</span>
                        {sum && <span className="mt-1 block text-sm text-muted">{sum}</span>}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <div>
                <h3 className="text-lg font-bold text-navy-900">What changes the price</h3>
                <dl className="mt-4 space-y-5">
                  {s.cost.factors.map((f) => (
                    <div key={f.title}>
                      <dt className="font-semibold text-navy-900">{f.title}</dt>
                      <dd className="mt-1 leading-relaxed text-muted">{f.body}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/pricing" className="mt-4 inline-flex min-h-11 items-center font-semibold text-royal-600 hover:text-navy-900">
                  See all prices
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Oil spec */}
        <section aria-labelledby="spec-title" className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <SectionHeading id="spec-title">{s.specTitle}</SectionHeading>
              <p className="mt-8 text-sm font-semibold text-navy-900">Approvals you may see in your manual</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.approvals.map((a) => (
                  <li key={a} className="rounded-full bg-silver-100 px-3.5 py-1.5 text-sm font-semibold text-navy-900">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                {s.spec.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <dl className="mt-10 divide-y divide-silver-100 border-y border-silver-100">
                {s.tips.map((t) => (
                  <div key={t.title} className="py-5">
                    <dt className="text-lg font-bold text-navy-900">{t.title}</dt>
                    <dd className="mt-1.5 max-w-2xl leading-relaxed text-muted">{t.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <FaqList title={`${s.name} questions`} faqs={s.faqs} />

        {/* Towns and other makes */}
        <section aria-labelledby="where-title" className="bg-[#F5F7FA] py-16 lg:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <SectionHeading id="where-title">Where we come to you</SectionHeading>
            <ul className="mt-6 flex flex-wrap gap-2">
              {towns.map((t) => (
                <li key={t.name}>
                  <Link
                    href={townPath(t.name)}
                    className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-royal-600 shadow-sm shadow-navy-900/5 transition-colors hover:text-navy-900"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm font-semibold text-navy-900">We also service</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
              {carServices
                .filter((x) => x.slug !== s.slug)
                .map((x) => (
                  <li key={x.slug}>
                    <Link href={servicePath(x.slug)} className="inline-flex min-h-11 items-center font-semibold text-royal-600 hover:text-navy-900">
                      {x.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        <div className="pt-20 lg:pt-28">
          <CtaBand heading={<>Ready when your {s.name} is.</>} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
