import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookButton from "@/components/BookButton";
import Breadcrumb from "@/components/Breadcrumb";
import FaqList from "@/components/FaqList";
import { SectionHeading } from "@/components/town/TownBits";
import { usd } from "@/lib/pricing";
import { roadside } from "@/lib/roadside";
import { towns, zoneRadiusMiles } from "@/lib/serviceArea";
import { siteUrl } from "@/lib/seo";
import { roadsidePath } from "@/lib/services";
import { site } from "@/lib/site";

const path = "/contact";
const title = "Contact Quick Mobile Euro Lube | (914) 510-7716";
const description =
  "Call or text Quick Mobile Euro Lube at (914) 510-7716, WhatsApp (646) 652-9547 or email us. Mobile European oil changes in Westchester County, NY.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description },
};

const smsHref = site.phoneHref.replace("tel:", "sms:");

const lines = [
  { label: "Call", value: site.phoneDisplay, href: site.phoneHref, note: "Best for roadside help or a same-day question" },
  { label: "Text", value: site.phoneDisplay, href: smsHref, note: "Send your car's year, make and model" },
  { label: "WhatsApp", value: site.phone2Display, href: site.whatsappHref, note: "Good for photos or a location pin", external: true },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, note: "For fleets, receipts and anything longer" },
];

const details = [
  { k: "Hours", v: "Monday to Sunday, 8 AM to 6 PM. Roadside help after hours is on request." },
  { k: "Base", v: `${site.address.street}, ${site.address.city}, ${site.address.region}. We come to you, so there is no need to drive here.` },
  { k: "Service area", v: `${towns.length} towns in Westchester County, up to ${zoneRadiusMiles.extended} miles from Yonkers` },
  { k: "Company", v: `${site.name} is a trade name of ${site.legalName}` },
];

const faqs = [
  {
    q: "What is the phone number for Quick Mobile Euro Lube?",
    a: `${site.phoneDisplay}, for calls and texts. On WhatsApp, message ${site.phone2Display}. Our email is ${site.email}.`,
  },
  {
    q: "How soon will you confirm my booking?",
    a: "Within 1–2 hours. You can book online at any time.",
  },
  {
    q: "What should I have ready when I get in touch?",
    a: "For an oil change: the car's year, make and model, and the town it is in. For roadside help: where the car is and what happened. If you are on a highway, stay somewhere safe, away from traffic.",
  },
  {
    q: "Does it cost more after hours?",
    a: `Roadside help is ${usd(roadside.afterHoursFee)} more after hours or on Sunday, and after-hours dispatch is on request.`,
  },
];

export default function ContactPage() {
  const url = `${siteUrl}${path}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: title,
      url,
      description,
      mainEntity: {
        "@type": "AutoRepair",
        "@id": `${siteUrl}/#business`,
        name: site.name,
        url: siteUrl,
        telephone: "+19145107716",
        email: site.email,
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer service", telephone: "+19145107716", email: site.email, areaServed: "US" },
          { "@type": "ContactPoint", contactType: "customer service", name: "WhatsApp", telephone: "+16466529547", url: site.whatsappHref, areaServed: "US" },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Contact", item: url },
      ],
    },
  ];

  return (
    <>
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        <section className="mx-auto max-w-[1360px] px-4 pb-16 pt-8 sm:px-6 lg:px-10 lg:pb-24 lg:pt-12">
          <Breadcrumb current="Contact" />
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            <div>
              <h1 className="text-balance text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-navy-900">
                Talk to <span className="text-gradient-blue inline-block pb-[0.12em]">us.</span>
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                Call or text {site.name} at <span className="whitespace-nowrap">{site.phoneDisplay}</span>, every day from 8 AM to 6 PM. If you already know what you need, booking
                online takes about two minutes.
              </p>
              <div className="mt-8">
                <BookButton />
              </div>
            </div>

            <ul className="divide-y divide-silver-300/60 border-y border-silver-300/60">
              {lines.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid gap-1 py-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
                  >
                    <span className="font-bold text-navy-900">{l.label}</span>
                    <span>
                      <span className="block break-words text-xl font-extrabold tracking-tight text-royal-600 transition-colors group-hover:text-navy-900 sm:text-2xl">
                        {l.value}
                      </span>
                      <span className="mt-1 block text-sm text-muted">{l.note}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="details-title" className="bg-[#F5F7FA] py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1360px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:px-10">
            <SectionHeading id="details-title">When and where</SectionHeading>
            <div>
              <dl className="divide-y divide-silver-300/60 border-y border-silver-300/60">
                {details.map((d) => (
                  <div key={d.k} className="grid gap-1 py-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6">
                    <dt className="font-bold text-navy-900">{d.k}</dt>
                    <dd className="leading-relaxed text-muted">{d.v}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-royal-600">
                {[
                  { label: "Check your town", href: "/mobile-oil-change" },
                  { label: "Roadside help", href: roadsidePath },
                  { label: "Change or cancel a booking", href: "/cancellation-policy" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-2 underline underline-offset-4 hover:text-navy-900">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="pt-16 lg:pt-24">
          <FaqList title="Before you call" faqs={faqs} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
