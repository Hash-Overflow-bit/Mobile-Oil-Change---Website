import { site } from "@/lib/site";
import { tiers } from "@/lib/pricing";
import { towns, base, zoneRadiusMiles } from "@/lib/serviceArea";

export const siteUrl = "https://www.quickmobileeurolube.com";

/** "Hastings-on-Hudson" -> "hastings-on-hudson", "White Plains" -> "white-plains" */
export function townSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function townPath(name: string): string {
  return `/mobile-oil-change/${townSlug(name)}`;
}

/** Spanish town page, e.g. /es/cambio-de-aceite/yonkers */
export function townPathEs(name: string): string {
  return `/es/cambio-de-aceite/${townSlug(name)}`;
}

/** FAQPage structured data. Pass only questions that are visible on the page. */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** BreadcrumbList structured data. Mirrors the breadcrumb shown on the page; Home is added first. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...items].map((i, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: i.name,
      item: `${siteUrl}${i.path}`,
    })),
  };
}

export const fromPrice = Math.min(...tiers.map((t) => t.price));

// LocalBusiness structured data (site-wide). Only facts that are already shown on the site.
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${siteUrl}/#business`,
  name: site.name,
  legalName: site.legalName,
  url: siteUrl,
  description:
    "Mobile oil change service in Westchester County, NY that works only on European cars: BMW, Mercedes-Benz, Audi, Volkswagen, Porsche and Mercedes Sprinter diesel vans. Also roadside help.",
  telephone: "+19145107716",
  email: site.email,
  priceRange: `$${fromPrice}–$${Math.max(...tiers.map((t) => t.price))}`,
  image: `${siteUrl}/brand/eml-badge.svg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: base.lat, longitude: base.lng },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  areaServed: towns.map((t) => ({ "@type": "City", name: `${t.name}, NY` })),
  serviceArea: {
    "@type": "GeoCircle",
    geoMidpoint: { "@type": "GeoCoordinates", latitude: base.lat, longitude: base.lng },
    geoRadius: Math.round(zoneRadiusMiles.extended * 1609.344),
  },
  makesOffer: tiers.map((t) => ({
    "@type": "Offer",
    price: t.price,
    priceCurrency: "USD",
    itemOffered: { "@type": "Service", name: `${t.name} mobile oil change` },
  })),
};
