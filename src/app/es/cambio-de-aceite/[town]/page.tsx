import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { CtaBand, Eyebrow, FactStrip, SectionHeading } from "@/components/town/TownBits";
import { tiers, usd } from "@/lib/pricing";
import { site } from "@/lib/site";
import { serviceWindows, towns, travelFee, zoneRadiusMiles, type ServiceWindow } from "@/lib/serviceArea";
import { fromPrice, siteUrl, townPath, townPathEs, townSlug } from "@/lib/seo";
import { townContentEs } from "@/lib/townContentEs";
import drivewayPhoto from "@/assets/hero/oil-change-driveway.webp";

type Params = { town: string };

export const dynamicParams = false;

const spanishTowns = towns.filter((t) => townContentEs[t.name]);

export function generateStaticParams(): Params[] {
  return spanishTowns.map((t) => ({ town: townSlug(t.name) }));
}

function findTown(slug: string) {
  return spanishTowns.find((t) => townSlug(t.name) === slug);
}

const windowEs: Record<ServiceWindow, string> = { morning: "mañana", midday: "mediodía", afternoon: "tarde" };

const tierNamesEs: Record<string, string> = {
  "euro-4-cyl": "Euro 4 cilindros",
  "euro-6-cyl": "Euro 6 cilindros / V6",
  "euro-v8": "Euro V8",
  "sprinter-diesel": "Sprinter diésel",
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { town: slug } = await params;
  const town = findTown(slug);
  if (!town) return {};
  const content = townContentEs[town.name];
  const shortTitle = `Cambio de aceite a domicilio en ${town.name}, NY`;
  const title = shortTitle.length + 3 + site.name.length <= 62 ? `${shortTitle} | ${site.name}` : shortTitle;
  const description = `${content.metaDescription} Desde $${fromPrice}.`;
  const path = townPathEs(town.name);
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { es: path, en: townPath(town.name), "x-default": townPath(town.name) },
    },
    openGraph: { title, description, url: path, locale: "es_US", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SpanishTownPage({ params }: { params: Promise<Params> }) {
  const { town: slug } = await params;
  const town = findTown(slug);
  if (!town) notFound();
  const content = townContentEs[town.name];

  const win = serviceWindows[town.window];
  const core = town.zone === "core";
  const miles = Math.round(town.miles);

  const faqs = [
    ...content.faqs,
    {
      q: `¿Hacen cambios de aceite a domicilio en ${town.name}?`,
      a: `Sí. Vamos a su casa, oficina o flotilla en ${town.name}. Está en nuestra ${
        core
          ? `zona principal (a menos de ${zoneRadiusMiles.core} millas de nuestra base en Yonkers), por eso el traslado es gratis`
          : `zona extendida (entre ${zoneRadiusMiles.core} y ${zoneRadiusMiles.extended} millas de nuestra base en Yonkers), por eso el traslado cuesta $${travelFee.extended}, sin cargo si son 2 o más vehículos en la misma dirección`
      }.`,
    },
    {
      q: `¿Cuándo visitan ${town.name}?`,
      a: `${town.name} está en nuestra ruta de la ${windowEs[town.window]}, ${win.time}. Trabajamos de lunes a domingo, de 8 AM a 6 PM, y usted elige su horario al reservar.`,
    },
    {
      q: "¿Cuánto cuesta?",
      a: `Desde ${usd(fromPrice)} para un auto europeo de 4 cilindros, con aceite sintético completo aprobado por el fabricante, filtro OEM y lavado sin agua gratis. Usted ve el precio antes de reservar y paga después del servicio.`,
    },
    {
      q: "¿Qué autos atienden?",
      a: "Autos europeos como BMW, Mercedes-Benz, Audi, Volkswagen y Porsche, y también camionetas Mercedes Sprinter diésel.",
    },
    {
      q: "¿Puedo reservar en español?",
      a: `Puede empezar su reserva en español en nuestra página de reservas. El calendario de horarios está en inglés. Si prefiere, llámenos al ${site.phoneDisplay} y le ayudamos en español.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Cambio de aceite a domicilio en ${town.name}, NY`,
    serviceType: "Cambio de aceite a domicilio",
    inLanguage: "es",
    url: `${siteUrl}${townPathEs(town.name)}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "City", name: `${town.name}, NY` },
    offers: tiers.map((t) => ({ "@type": "Offer", name: tierNamesEs[t.id] ?? t.name, price: t.price, priceCurrency: "USD" })),
  };

  const others = spanishTowns.filter((t) => t.name !== town.name);

  return (
    <>
      <SiteHeader />
      <main lang="es">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        {/* Hero */}
        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
          <nav aria-label="Ruta de navegación" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/es" className="inline-block py-1 hover:text-navy-900">
                  Inicio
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
              <Eyebrow>
                {core ? "Zona principal" : "Zona extendida"} · {miles === 0 ? "Nuestra base" : `a ${miles} mi de Yonkers`}
              </Eyebrow>
              <h1 className="mt-4 text-balance text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.04em] text-navy-900">
                Cambio de aceite a su puerta en <span className="text-gradient-blue inline-block">{town.name}.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Llevamos aceite sintético con especificación del fabricante a su casa, oficina o flotilla en {town.name}, con lavado sin
                agua gratis. Desde {usd(fromPrice)}, {core ? "con traslado gratis" : `con $${travelFee.extended} de traslado`}.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  href="/es/reservar"
                  className="btn-shine inline-flex h-13 items-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-royal-600 px-6 font-semibold text-white shadow-xl shadow-royal-600/25"
                >
                  Reserve en {town.name}
                </Link>
                <a
                  href="#precios"
                  className="inline-flex h-13 items-center rounded-xl border border-silver-300 px-6 font-semibold text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
                >
                  Ver precios
                </a>
              </div>
              <p className="mt-5 text-sm text-muted">
                ¿Preguntas? Llame al{" "}
                <a href={site.phoneHref} className="font-semibold text-royal-600 hover:text-navy-900">
                  {site.phoneDisplay}
                </a>{" "}
                ·{" "}
                <Link href={townPath(town.name)} hrefLang="en" lang="en" className="font-medium hover:text-navy-900">
                  English version
                </Link>
              </p>
            </div>

            <div className="relative">
              <Image
                src={drivewayPhoto}
                alt="Técnicos revisando el motor de un BMW con el capó abierto en la entrada de la casa de un cliente"
                placeholder="blur"
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/3] w-full rounded-3xl object-cover object-[70%_50%] shadow-2xl shadow-navy-900/20 lg:aspect-[4/4.2]"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-xl shadow-navy-900/20 backdrop-blur sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-xs sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal-600">Ruta de {town.name}</p>
                <p className="mt-1 text-lg font-bold capitalize text-navy-900">
                  {windowEs[town.window]}, {win.time}
                </p>
                <p className="mt-0.5 text-sm text-muted">Lunes a domingo, 8 AM a 6 PM</p>
              </div>
            </div>
          </div>
        </section>

        {/* Facts */}
        <section aria-label={`Datos del servicio en ${town.name}`} className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <FactStrip
            facts={[
              { label: "Desde Yonkers", value: miles === 0 ? "Base" : `${miles} mi`, note: core ? "Zona principal" : "Zona extendida" },
              { label: "Traslado", value: core ? "Gratis" : `$${travelFee.extended}`, note: core ? `A menos de ${zoneRadiusMiles.core} millas` : "Sin cargo con 2+ autos en la misma dirección" },
              { label: "Horario de visita", value: windowEs[town.window].charAt(0).toUpperCase() + windowEs[town.window].slice(1), note: win.time },
              { label: "Cambio de aceite desde", value: usd(fromPrice), note: "Precio fijo, lavado gratis incluido" },
            ]}
          />
        </section>

        {/* Local detail */}
        <section aria-labelledby="local-title" className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-6 lg:px-10 lg:pt-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <Eyebrow>Servicio local</Eyebrow>
              <div className="mt-3">
                <SectionHeading id="local-title">Cambio de aceite a domicilio en {town.name}</SectionHeading>
              </div>
              <p className="mt-8 text-sm font-semibold text-navy-900">Zonas que visitamos</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {content.areas.map((a) => (
                  <li key={a} className="rounded-full bg-silver-100 px-3.5 py-1.5 text-sm font-semibold text-navy-900">
                    {a}
                  </li>
                ))}
              </ul>
              {town.zips.length > 0 && (
                <>
                  <p className="mt-8 text-sm font-semibold text-navy-900">Códigos postales que atendemos aquí</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {town.zips.map((z) => (
                      <li key={z} className="rounded-full bg-silver-100 px-3.5 py-1.5 text-sm font-semibold tabular-nums text-navy-900">
                        {z}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <div>
              <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                {content.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <dl className="mt-10 divide-y divide-silver-100 border-y border-silver-100">
                {content.access.map((a) => (
                  <div key={a.title} className="py-5">
                    <dt className="text-lg font-bold text-navy-900">{a.title}</dt>
                    <dd className="mt-1.5 max-w-2xl leading-relaxed text-muted">{a.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="precios" aria-labelledby="precios-title" className="mt-20 bg-[#F5F7FA] py-20 lg:mt-28 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="max-w-2xl">
              <Eyebrow>Precios</Eyebrow>
              <div className="mt-3">
                <SectionHeading id="precios-title">
                  Precios fijos en {town.name}. <span className="text-gradient-blue inline-block">Sin sorpresas.</span>
                </SectionHeading>
              </div>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Piezas, mano de obra y lavado sin agua gratis incluidos.{" "}
                {core ? "Aquí el traslado es gratis." : `El traslado a ${town.name} cuesta $${travelFee.extended}, sin cargo con 2 o más autos en la misma dirección.`}
              </p>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tiers.map((t) => (
                <li key={t.id} className="rounded-2xl bg-white p-6 shadow-sm shadow-navy-900/5">
                  <h3 className="text-lg font-bold text-navy-900">{tierNamesEs[t.id] ?? t.name}</h3>
                  <p className="mt-1 text-3xl font-extrabold text-navy-900">{usd(t.price)}</p>
                  <p className="mt-2 text-sm text-muted">Hasta {t.quarts} cuartos de aceite sintético</p>
                  <p className="mt-2 text-sm text-muted">Ejemplos: {t.fits}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <Eyebrow>Preguntas frecuentes</Eyebrow>
              <div className="mt-3">
                <SectionHeading id="faq-title">Preguntas de conductores de {town.name}</SectionHeading>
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

        {/* Other Spanish towns */}
        <section aria-labelledby="otras-title" className="bg-[#F5F7FA] py-16 lg:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading id="otras-title">También atendemos</SectionHeading>
              <Link href="/es" className="font-semibold text-royal-600 hover:text-navy-900">
                Todas las ciudades →
              </Link>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((t) => (
                <li key={t.name}>
                  <Link
                    href={townPathEs(t.name)}
                    className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-silver-300/60 bg-white p-5 text-lg font-bold text-navy-900 transition hover:-translate-y-0.5 hover:border-royal-500/50 hover:shadow-lg hover:shadow-navy-900/5"
                  >
                    {t.name}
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
          <CtaBand
            heading={<>¿Listo para su cambio de aceite en {town.name}?</>}
            body="Elija su auto, vea el precio y escoja un horario. Usted paga después del servicio."
            bookLabel="Reserve su cambio de aceite"
            bookHref="/es/reservar"
            callLabel="Llame al"
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
