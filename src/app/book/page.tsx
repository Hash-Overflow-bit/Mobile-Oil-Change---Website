import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookingFlow from "@/components/booking/BookingFlow";
import { tiers } from "@/lib/pricing";
import { site } from "@/lib/site";

const fromPrice = Math.min(...tiers.map((t) => t.price));

export const metadata: Metadata = {
  title: "Book Your Mobile Oil Change | Quick Mobile Euro Lube",
  alternates: { canonical: "/book", languages: { en: "/book", es: "/es/reservar", "x-default": "/book" } },
  description: `Book a full-synthetic European oil change at your home, office or fleet lot in Westchester. Check your ZIP, pick your car and see your price. From $${fromPrice}.`,
};

export default function BookPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-[#F5F7FA]">
        <div className="border-b border-silver-100 bg-white">
          <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="inline-block py-1 hover:text-navy-900">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="font-medium text-navy-900">
                  Book
                </li>
              </ol>
            </nav>
            <h1 className="mt-3 text-balance text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900">
              Book your <span className="text-gradient-blue inline-block">oil change</span>
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Three quick steps. You&apos;ll see your price before you book, and you pay after the job is done.{" "}
              {site.hours}.
            </p>
          </div>
        </div>
        {/* useSearchParams (pre-filled ZIP / car) needs a Suspense boundary for static rendering */}
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <BookingFlow />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
