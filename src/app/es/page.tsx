import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { tiers, usd } from "@/lib/pricing";
import { site } from "@/lib/site";
import { towns, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import { fromPrice, siteUrl, townPath, townPathEs } from "@/lib/seo";
import { townContentEs } from "@/lib/townContentEs";

const title = "Cambio de aceite a domicilio Westchester | Quick Mobile Euro Lube";
const description = `Cambio de aceite sintético a domicilio para BMW, Mercedes, Audi, VW y Porsche en Westchester. Lavado gratis, desde $${fromPrice}. Pague después.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/es", languages: { en: "/", es: "/es", "x-default": "/" } },
  openGraph: { title, description, url: "/es", locale: "es_US", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description },
};

const tierNamesEs: Record<string, string> = {
  "euro-4-cyl": "Euro 4 cilindros",
  "euro-6-cyl": "Euro 6 cilindros / V6",
  "euro-v8": "Euro V8",
  "sprinter-diesel": "Sprinter diésel",
};

const steps = [
  { n: "1", t: "Reserve en línea", d: "Indique su auto y su código postal, y vea su precio antes de reservar." },
  { n: "2", t: "Vamos a usted", d: "Le confirmamos la cita y llegamos a su casa, oficina o flotilla en el horario asignado a su zona." },
  { n: "3", t: "Listo para manejar", d: "Aceite sintético con especificación del fabricante, filtro OEM y lavado sin agua gratis. Usted paga después del servicio." },
];

const faqs = [
  {
    q: "¿Hacen cambios de aceite a domicilio en Westchester?",
    a: `Sí. Vamos a su casa, oficina o flotilla en todo el condado de Westchester. Dentro de ${zoneRadiusMiles.core} millas de nuestra base en Yonkers el traslado es gratis; entre ${zoneRadiusMiles.core} y ${zoneRadiusMiles.extended} millas el traslado cuesta $${travelFee.extended} (sin cargo si son 2 o más vehículos en la misma dirección).`,
  },
  {
    q: "¿Cuánto cuesta?",
    a: `Desde ${usd(fromPrice)} para un auto europeo de 4 cilindros, con aceite sintético completo aprobado por el fabricante, filtro OEM y lavado sin agua gratis. El precio se ve antes de reservar y se paga después del servicio.`,
  },
  {
    q: "¿Qué marcas atienden?",
    a: "Autos europeos como BMW, Mercedes-Benz, Audi, Volkswagen y Porsche, y también camionetas Mercedes Sprinter diésel.",
  },
  {
    q: "¿Cómo cambio o cancelo mi cita?",
    a: `Llámenos al ${site.phoneDisplay} o escríbanos por WhatsApp. Las políticas completas están en la página de cancelación (en inglés).`,
  },
];

export default function SpanishHome() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Cambio de aceite a domicilio en Westchester, NY",
    serviceType: "Cambio de aceite a domicilio",
    inLanguage: "es",
    url: `${siteUrl}/es`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "AdministrativeArea", name: "Westchester County, NY" },
    offers: tiers.map((t) => ({ "@type": "Offer", name: tierNamesEs[t.id] ?? t.name, price: t.price, priceCurrency: "USD" })),
  };

  return (
    <>
      <SiteHeader />
      <main lang="es" className="bg-[#F5F7FA]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <div className="border-b border-silver-100 bg-white">
          <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
            <p className="text-sm text-muted">
              <Link href="/" hrefLang="en" lang="en" className="inline-block py-1 font-medium hover:text-navy-900">
                English version
              </Link>
            </p>
            <h1 className="mt-3 max-w-3xl text-balance text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900">
              Cambio de aceite <span className="text-gradient-blue inline-block">a domicilio</span> en Westchester
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Llevamos el cambio de aceite sintético completo, con la especificación del fabricante, para su BMW,
              Mercedes, Audi, VW o Porsche. Desde {usd(fromPrice)}, con lavado sin agua gratis. Usted paga después del
              servicio.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/es/reservar"
                className="btn-shine inline-flex h-13 items-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-royal-600 px-6 font-semibold text-white shadow-xl shadow-royal-600/25"
              >
                Reserve su cambio de aceite
              </Link>
              <a href={site.phoneHref} className="font-semibold text-navy-900 hover:text-royal-600">
                Llame: {site.phoneDisplay}
              </a>
            </div>
            <p className="mt-3 text-sm text-muted">Puede reservar en español. Solo el calendario de horarios está en inglés; si prefiere, llámenos y le ayudamos en español.</p>
          </div>
        </div>

        <div className="mx-auto max-w-[1360px] space-y-14 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
          <section aria-labelledby="como-title">
            <h2 id="como-title" className="text-2xl font-bold tracking-tight text-navy-900">
              Cómo funciona
            </h2>
            <ol className="mt-4 grid gap-4 sm:grid-cols-3">
              {steps.map((s) => (
                <li key={s.n} className="rounded-2xl bg-white p-5 shadow-sm shadow-navy-900/5">
                  <p className="text-sm font-semibold text-royal-600">Paso {s.n}</p>
                  <h3 className="mt-1 text-lg font-bold text-navy-900">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="precios-title">
            <h2 id="precios-title" className="text-2xl font-bold tracking-tight text-navy-900">
              Precios del cambio de aceite
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tiers.map((t) => (
                <li key={t.id} className="rounded-2xl bg-white p-5 shadow-sm shadow-navy-900/5">
                  <h3 className="text-lg font-bold text-navy-900">{tierNamesEs[t.id] ?? t.name}</h3>
                  <p className="mt-1 text-2xl font-extrabold text-navy-900">{usd(t.price)}</p>
                  <p className="mt-2 text-sm text-muted">Hasta {t.quarts} cuartos de aceite sintético</p>
                  <p className="mt-2 text-sm text-muted">Ejemplos: {t.fits}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="zona-title">
            <h2 id="zona-title" className="text-2xl font-bold tracking-tight text-navy-900">
              Dónde trabajamos
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Salimos de Yonkers. Traslado gratis hasta {zoneRadiusMiles.core} millas; ${travelFee.extended} de traslado entre{" "}
              {zoneRadiusMiles.core} y {zoneRadiusMiles.extended} millas. Horario: lunes a domingo, 8 AM a 6 PM.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm">
              {towns.map((t) => (
                <li key={t.name}>
                  <Link
                    href={townContentEs[t.name] ? townPathEs(t.name) : townPath(t.name)}
                    hrefLang={townContentEs[t.name] ? "es" : "en"}
                    className="inline-flex min-h-11 items-center rounded-full bg-white px-4 font-semibold text-royal-600 shadow-sm shadow-navy-900/5 transition-colors hover:bg-navy-900/5 hover:text-navy-900"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq-title">
            <h2 id="faq-title" className="text-2xl font-bold tracking-tight text-navy-900">
              Preguntas frecuentes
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
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
