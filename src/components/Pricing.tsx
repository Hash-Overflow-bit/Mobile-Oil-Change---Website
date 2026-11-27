import Link from "next/link";
import { site } from "@/lib/site";
import { tiers, includedInEveryTier, extraOilPerQuart, type Tier } from "@/lib/pricing";

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PriceCard({ tier }: { tier: Tier }) {
  const dark = tier.featured;
  return (
    <li
      className={`relative flex flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-1 sm:p-8 ${
        dark
          ? "order-first bg-gradient-to-br from-navy-900 via-navy-900 to-navy-800 text-white shadow-2xl shadow-navy-900/30 lg:order-none lg:-my-4 lg:py-12"
          : "border border-silver-300/70 bg-white text-ink shadow-lg shadow-navy-900/5 hover:border-royal-500/50 hover:shadow-xl hover:shadow-navy-900/10"
      }`}
    >
      {dark && (
        <span className="absolute right-6 top-6 rounded-full bg-royal-500 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">
          Most popular
        </span>
      )}

      <h3 className={`text-lg font-bold ${dark ? "text-white" : "text-navy-900"}`}>{tier.name}</h3>
      <p className={`mt-1 text-sm ${dark ? "text-sky-200/80" : "text-muted"}`}>Full-synthetic oil change</p>

      <p className="mt-6 flex items-baseline gap-2">
        <span className={`text-5xl font-extrabold tracking-tight ${dark ? "text-white" : "text-navy-900"}`}>${tier.price}</span>
        <span className={`text-sm ${dark ? "text-silver-300" : "text-muted"}`}>/ service</span>
      </p>

      <p className={`mt-4 text-sm leading-relaxed ${dark ? "text-silver-300" : "text-muted"}`}>{tier.oil}</p>
      <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-silver-300" : "text-muted"}`}>
        <span className={`font-semibold ${dark ? "text-white" : "text-navy-900"}`}>Fits: </span>
        {tier.fits}
      </p>

      <ul className={`mt-6 space-y-2.5 border-t pt-6 text-sm ${dark ? "border-white/15" : "border-silver-100"}`}>
        {includedInEveryTier.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <span aria-hidden className={`h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-sky-400" : "bg-royal-500"}`} />
            {item}
          </li>
        ))}
      </ul>

      {/* mt-auto pins every button to the card bottom so the three line up */}
      <div className="mt-auto pt-8">
        <Link
          href={site.bookHref}
          className={`btn-shine flex h-12 w-full items-center justify-center gap-2 rounded-xl font-semibold ${
            dark
              ? "bg-white text-navy-900"
              : "border border-navy-900/15 text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
          }`}
        >
          {tier.bookLabel}
          <Arrow />
        </Link>
      </div>
    </li>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">Pricing</p>
          <h2
            id="pricing-title"
            className="mt-3 text-balance text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900"
          >
            Flat-rate. <span className="text-gradient-blue inline-block">No surprises.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Parts, labor and travel within 10 miles included. Final price confirmed after a quick VIN check.
          </p>
        </div>

        <ul className="mx-auto mt-14 grid max-w-xl items-stretch gap-6 lg:mt-20 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {tiers.map((tier) => (
            <PriceCard key={tier.id} tier={tier} />
          ))}
        </ul>

        {/* Performance cars: priced by quote */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-royal-500/20 bg-sky-200/25 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7 lg:mt-14">
          <div>
            <p className="font-bold text-navy-900">V8 / AMG / M / Turbo S?</p>
            <p className="mt-1 text-sm text-muted">
              Enter your VIN when booking and we&apos;ll send your exact price within 2 hours.
            </p>
          </div>
          <Link
            href={site.bookHref}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-royal-600 transition-colors hover:text-navy-900"
          >
            Request a quote
            <Arrow />
          </Link>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Sales tax applies at your service location · Extra oil ${extraOilPerQuart}/qt · Air filter, cabin filter and
          wipers available at booking ·{" "}
          <Link href="/services" className="inline-block py-2 font-semibold text-royal-600 hover:text-navy-900">
            Full pricing
          </Link>
        </p>
      </div>
    </section>
  );
}
