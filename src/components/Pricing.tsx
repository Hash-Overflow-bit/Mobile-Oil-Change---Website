import Link from "next/link";
import { site } from "@/lib/site";
import { tiers, extraOilPerQuart, addOns, discounts, usd, type Tier } from "@/lib/pricing";
import { zoneRadiusMiles } from "@/lib/serviceArea";

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PriceCard({ tier }: { tier: Tier }) {
  const dark = tier.featured;
  return (
    <li
      className={`relative flex flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-1 ${
        dark
          ? "order-first bg-gradient-to-br from-navy-900 via-navy-900 to-navy-800 text-white shadow-2xl shadow-navy-900/30 md:order-none xl:-my-4 xl:py-11"
          : "border border-silver-300/70 bg-white text-ink shadow-lg shadow-navy-900/5 hover:border-royal-500/50 hover:shadow-xl hover:shadow-navy-900/10"
      }`}
    >
      {dark && (
        <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-royal-500 to-sky-400 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-md shadow-royal-500/30">
          Most popular
        </span>
      )}

      <h3 className={`text-lg font-bold ${dark ? "text-white" : "text-navy-900"}`}>{tier.name}</h3>
      <p className={`mt-1 text-sm ${dark ? "text-sky-200/80" : "text-muted"}`}>
        {tier.id === "sprinter-diesel" ? "Diesel preventive maintenance" : "Full-synthetic oil change"}
      </p>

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
        {tier.included.map((item) => {
          const highlight = item.startsWith("Free");
          return (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden
                className={`mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-sky-400" : "bg-royal-500"}`}
              />
              <span className={highlight ? `font-semibold ${dark ? "text-sky-200" : "text-royal-600"}` : ""}>{item}</span>
            </li>
          );
        })}
      </ul>

      {/* mt-auto pins every button to the card bottom so they line up */}
      <div className="mt-auto pt-8">
        <Link
          href={`${site.bookHref}?tier=${tier.id}`}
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

function SaveIcon() {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-royal-600 shadow-sm shadow-navy-900/5">
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8ZM7.5 7.5h.01" />
      </svg>
    </span>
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
            Parts, labor, a free waterless wash and travel within {zoneRadiusMiles.core} miles included. Final price confirmed after a quick
            VIN check.
          </p>
        </div>

        <ul className="mx-auto mt-14 grid max-w-xl items-stretch gap-6 md:max-w-none md:grid-cols-2 lg:mt-20 xl:grid-cols-4 xl:gap-6">
          {tiers.map((tier) => (
            <PriceCard key={tier.id} tier={tier} />
          ))}
        </ul>

        {/* Ways to save */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14">
          <div className="flex gap-4 rounded-2xl bg-sky-200/25 p-6 sm:p-7">
            <SaveIcon />
            <div>
              <p className="font-bold text-navy-900">Save ${discounts.multiVehicle} per car</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Book 2 or more oil services at the same address or lot: family cars, neighbors or coworkers.
              </p>
            </div>
          </div>
          <div className="flex gap-4 rounded-2xl bg-sky-200/25 p-6 sm:p-7">
            <SaveIcon />
            <div>
              <p className="font-bold text-navy-900">Save ${discounts.roadsideBundle} with roadside</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Add an oil change to any roadside call, such as a jump-start or flat tire, and we take ${discounts.roadsideBundle}{" "}
                off.{" "}
                <a href="#roadside" className="inline-block font-semibold text-royal-600 hover:text-navy-900">
                  See roadside
                </a>
              </p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted">
          Extra oil beyond your tier: {usd(extraOilPerQuart)}/qt ·{" "}
          {addOns.map((a) => `${a.name}: ${a.price.toLowerCase()}`).join(" · ")} · Sales tax applies at your service
          location · Larger engines (V10/V12) by quote
        </p>
        <p className="mt-2 text-center">
          <Link href="/pricing" className="inline-flex min-h-11 items-center font-semibold text-royal-600 hover:text-navy-900">
            Full price list, with travel and roadside
          </Link>
        </p>
      </div>
    </section>
  );
}
