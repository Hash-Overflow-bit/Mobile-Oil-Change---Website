"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { checkZip, travelFee, extendedDeposit, serviceWindows, type ServiceWindow, type ZipResult } from "@/lib/serviceArea";
import { roadsideReach } from "@/lib/roadside";
import { site } from "@/lib/site";

// Answers as soon as 5 digits are typed; onResult lets the map fly to the matching town.
export default function ZipChecker({ onResult }: { onResult?: (result: ZipResult) => void }) {
  const inputId = useId();
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<ZipResult | null>(null);

  function onChange(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 5);
    setZip(digits);
    const next = digits.length === 5 ? checkZip(digits) : null;
    setResult(next);
    if (next) onResult?.(next);
  }

  return (
    <div className="rounded-2xl border border-silver-300/70 bg-white p-5 shadow-lg shadow-navy-900/5 sm:p-6">
      <label htmlFor={inputId} className="block font-bold text-navy-900">
        Check your ZIP code
      </label>
      <input
        id={inputId}
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="e.g. 10583"
        value={zip}
        onChange={(e) => onChange(e.target.value)}
        className="mt-3 h-12 w-full rounded-xl border border-silver-300 bg-silver-100/60 px-4 text-lg font-semibold tracking-[0.12em] text-navy-900 outline-none transition-colors placeholder:font-normal placeholder:tracking-normal placeholder:text-muted focus:border-royal-500 focus:bg-white"
      />

      <div aria-live="polite" className="mt-3 min-h-[3rem] text-sm leading-relaxed">
        {result === null && <p className="text-muted">Enter a 5-digit ZIP to see your travel fee for oil changes and roadside help.</p>}

        {result?.status === "core" && (
          <p className="text-navy-900">
            <span className="font-bold">{result.town} is in our Core zone.</span> $0 travel.{" "}
            <Link href={`${site.bookHref}?zip=${zip}`} className="font-semibold text-royal-600 hover:text-navy-900">
              Book now →
            </Link>
          </p>
        )}

        {result?.status === "extended" && (
          <p className="text-navy-900">
            <span className="font-bold">{result.town} is in our Extended zone.</span> +${travelFee.extended} travel,
            waived for 2+ cars at the same address. Single-car bookings need a ${extendedDeposit} deposit to
            hold the slot, credited to your bill.{" "}
            <Link href={`${site.bookHref}?zip=${zip}`} className="font-semibold text-royal-600 hover:text-navy-900">
              Book now →
            </Link>
          </p>
        )}

        {result && result.status !== "none" && <WindowNote window={result.window} />}
        {result && result.status !== "none" && <RoadsideNote miles={result.miles} />}

        {result?.status === "none" && (
          <p className="text-navy-900">
            <span className="font-bold">We don&apos;t cover {zip} yet.</span> Call us at{" "}
            <a href={site.phoneHref} className="font-semibold text-royal-600 hover:text-navy-900">
              {site.phoneDisplay}
            </a>{" "}
            and we&apos;ll let you know when we expand.
          </p>
        )}
      </div>
    </div>
  );
}

function WindowNote({ window }: { window: ServiceWindow }) {
  const w = serviceWindows[window];
  return (
    <p className="mt-1.5 text-muted">
      <span className="font-semibold text-navy-900">Your service window:</span> {w.label}, {w.time} · Mon–Sat
    </p>
  );
}

function RoadsideNote({ miles }: { miles: number }) {
  const reach = roadsideReach(miles);
  return (
    <p className="mt-1.5 text-muted">
      <span className="font-semibold text-navy-900">Roadside:</span>{" "}
      {reach.status === "base" && "base price, no distance fee."}
      {reach.status === "extended" && `+$${reach.fee} distance fee.`}
      {reach.status === "quote" && (
        <>
          call{" "}
          <a href={site.phoneHref} className="font-semibold text-royal-600 hover:text-navy-900">
            {site.phoneDisplay}
          </a>{" "}
          for a quote.
        </>
      )}
    </p>
  );
}
