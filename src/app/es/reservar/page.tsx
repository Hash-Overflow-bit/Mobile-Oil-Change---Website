import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookingFlow from "@/components/booking/BookingFlow";
import { fromPrice } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "Reserve su cambio de aceite a domicilio | Quick Mobile Euro Lube";
const description = `Reserve un cambio de aceite sintético para su auto europeo en su casa, oficina o flotilla en Westchester. Revise su código postal, elija su auto y vea su precio. Desde $${fromPrice}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/es/reservar", languages: { es: "/es/reservar", en: "/book", "x-default": "/book" } },
  openGraph: { title, description, url: "/es/reservar", locale: "es_US", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description },
};

export default function ReservarPage() {
  return (
    <>
      <SiteHeader />
      <main lang="es" className="bg-[#F5F7FA]">
        <div className="border-b border-silver-100 bg-white">
          <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
            <nav aria-label="Ruta de navegación" className="text-sm text-muted">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/es" className="inline-block py-1 hover:text-navy-900">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="font-medium text-navy-900">
                  Reservar
                </li>
              </ol>
            </nav>
            <h1 className="mt-3 text-balance text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900">
              Reserve su <span className="text-gradient-blue inline-block">cambio de aceite</span>
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Tres pasos rápidos. Verá su precio antes de reservar y paga después del servicio. Lunes a domingo, 8 AM a 6 PM.
            </p>
            <p className="mt-3 max-w-2xl text-sm text-muted">
              El calendario de horarios del último paso está en inglés. Si prefiere, llámenos al{" "}
              <a href={site.phoneHref} className="font-semibold text-royal-600 hover:text-navy-900">
                {site.phoneDisplay}
              </a>{" "}
              y le ayudamos en español.{" "}
              <Link href="/book" hrefLang="en" lang="en" className="font-medium hover:text-navy-900">
                English version
              </Link>
            </p>
          </div>
        </div>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <BookingFlow lang="es" />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
