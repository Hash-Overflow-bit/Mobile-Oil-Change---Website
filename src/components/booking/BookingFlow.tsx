"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { tiers, addOns, extraOilPerQuart, usd, type Tier } from "@/lib/pricing";
import { checkZip, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import {
  acuity,
  acuityUrl,
  bookingRules,
  estimate,
  findTier,
  smsBody,
  smsHref,
  whatsappHref,
  windowText,
  type AcuityFill,
  type Coverage,
} from "@/lib/booking";
import { site } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { track } from "@/lib/analytics";

type ZipState = { zip: string; coverage: Coverage | null; checked: boolean };

function readZip(value: string): ZipState {
  const zip = value.replace(/\D/g, "").slice(0, 5);
  if (zip.length < 5) return { zip, coverage: null, checked: false };
  const r = checkZip(zip);
  return { zip, coverage: r.status === "none" ? null : r, checked: true };
}

export default function BookingFlow() {
  const params = useSearchParams();
  const zipId = useId();
  const step2Ref = useRef<HTMLElement>(null);
  const scheduleRef = useRef<HTMLElement>(null);

  const [zipState, setZipState] = useState<ZipState>({ zip: "", coverage: null, checked: false });
  const [tierId, setTierId] = useState<string>("");
  const [cars, setCars] = useState(1);
  const [extras, setExtras] = useState<string[]>([]);
  // The Acuity calendar stays hidden until the customer taps "Pick your time".
  const [showCalendar, setShowCalendar] = useState(false);

  // Pre-fill from homepage links: /book?zip=10701 and /book?tier=euro-v8
  useEffect(() => {
    const zip = params.get("zip");
    if (zip) setZipState(readZip(zip));
    const tier = findTier(params.get("tier"));
    if (tier) setTierId(tier.id);
  }, [params]);

  // Once revealed, scroll the calendar into view.
  useEffect(() => {
    if (showCalendar) scheduleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [showCalendar]);

  const { zip, coverage, checked } = zipState;
  const tier = findTier(tierId);
  const step = !coverage ? 1 : !tier ? 2 : 3;

  function onZip(value: string) {
    const next = readZip(value);
    setZipState(next);
    setShowCalendar(false);
    // One event per completed 5-digit ZIP (not per keystroke). No ZIP is sent, only the result.
    if (next.checked && next.zip !== zipState.zip) {
      track("zip_checked", { result: next.coverage ? next.coverage.status : "outside" });
    }
    // On phones, bring step 2 into view once the ZIP is confirmed.
    if (next.coverage && !zipState.coverage && window.innerWidth < 1024) {
      requestAnimationFrame(() => step2Ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-16">
      <Progress step={step} />

      <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-10">
        <div className="space-y-6">
          {/* Step 1: ZIP */}
          <StepCard n={1} title="Where's the car?" done={!!coverage}>
            <label htmlFor={zipId} className="block text-sm text-muted">
              Enter the ZIP code where we&apos;ll service your car.
            </label>
            <input
              id={zipId}
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="e.g. 10701"
              value={zip}
              onChange={(e) => onZip(e.target.value)}
              className="mt-3 block h-14 w-full max-w-xs rounded-xl border border-silver-300 bg-silver-100/60 px-4 text-xl font-semibold tracking-[0.14em] text-navy-900 outline-none transition-colors placeholder:text-base placeholder:font-normal placeholder:tracking-normal placeholder:text-muted focus:border-royal-500 focus:bg-white"
            />
            <div aria-live="polite" className="mt-4 text-sm leading-relaxed">
              {coverage && <CoverageNote coverage={coverage} />}
              {checked && !coverage && (
                <div className="rounded-xl bg-silver-100 p-4 text-navy-900">
                  <p>
                    <span className="font-bold">We may cover your area!</span> Call or text us and we&apos;ll confirm
                    if we can reach you — we&apos;re always looking to expand.
                  </p>
                  <ContactButtons className="mt-4" />
                </div>
              )}
            </div>
          </StepCard>

          {/* Step 2: car & service */}
          <StepCard n={2} title="Your car & service" done={!!tier} locked={!coverage} sectionRef={step2Ref}>
            <fieldset disabled={!coverage}>
              <legend className="text-sm text-muted">Choose the engine size. We confirm it with your VIN.</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {tiers.map((t) => (
                  <TierOption key={t.id} tier={t} checked={tierId === t.id} onSelect={() => {
                      setTierId(t.id);
                      track("service_selected", { tier: t.id });
                    }}
                  />
                ))}
              </div>
              <p className="mt-3 text-xs text-muted">
                Needs more oil than the tier includes? Extra oil is {usd(extraOilPerQuart)}/qt. V10 / V12 by quote.
              </p>
            </fieldset>

            <fieldset disabled={!coverage} className="mt-7">
              <legend className="font-semibold text-navy-900">How many cars?</legend>
              <p className="mt-1 text-sm text-muted">2+ cars at the same address: $15 off each and no travel fee.</p>
              <CarStepper value={cars} onChange={setCars} />
              {cars > 1 && (
                <p className="mt-2 text-xs text-muted">Different engine sizes? Book the most common one and tell us in your message.</p>
              )}
            </fieldset>

            <fieldset disabled={!coverage} className="mt-7">
              <legend className="font-semibold text-navy-900">Add-ons</legend>
              <p className="mt-1 text-sm text-muted">Priced for your car and confirmed before we fit anything.</p>
              <div className="mt-3 space-y-2">
                {addOns.map((a) => {
                  const on = extras.includes(a.name);
                  return (
                    <label
                      key={a.name}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${
                        on ? "border-royal-500 bg-sky-200/25" : "border-silver-300/70 hover:border-royal-500/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => setExtras(on ? extras.filter((x) => x !== a.name) : [...extras, a.name])}
                        className="h-5 w-5 shrink-0 accent-royal-600"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-navy-900">{a.name}</span>
                        <span className="block text-xs text-muted">{a.note}</span>
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-navy-900">{a.price}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </StepCard>
        </div>

        {/* Step 3: summary & book */}
        <aside className="lg:sticky lg:top-28">
          <StepCard n={3} title="Pick a time & book" locked={step < 3}>
            {coverage && tier ? (
              <Summary
                zip={zip}
                coverage={coverage}
                tier={tier}
                cars={cars}
                extras={extras}
                onPickTime={() => {
                  setShowCalendar(true);
                  track("calendar_open", { tier: tier.id, cars, zone: coverage.status });
                }}
              />
            ) : (
              <p className="text-sm text-muted">
                {coverage ? "Choose your car above to see your price." : "Enter your ZIP code to get started."}
              </p>
            )}
          </StepCard>
        </aside>
      </div>

      {acuity && coverage && tier && showCalendar && (() => {
        const est = estimate(tier, cars, coverage, extras);
        const fill: AcuityFill = { zip, coverage, tier, cars, extras, total: est.total, isFrom: est.isFrom };
        const url = acuityUrl(acuity, coverage, fill);
        return (
          <section
            ref={scheduleRef}
            id="schedule"
            aria-label="Choose your appointment time"
            className="mt-10 scroll-mt-24"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-navy-900">Pick your {windowText(coverage.window)} time</p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-royal-600 hover:underline"
              >
                Open booking page in a new tab ↗
              </a>
            </div>
            <CalendarFrame key={url} url={url} />
          </section>
        );
      })()}
    </div>
  );
}

// The scheduling page can take a few seconds to load; show a message instead of a blank box.
function CalendarFrame({ url }: { url: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative h-[900px] w-full">
      <iframe
        src={url}
        title="Schedule your appointment"
        onLoad={() => setLoaded(true)}
        className="h-full w-full rounded-2xl border border-silver-300/70"
      />
      {!loaded && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-start gap-4 rounded-2xl border border-silver-300/70 bg-white pt-24"
        >
          <span aria-hidden className="h-9 w-9 animate-spin rounded-full border-[3px] border-silver-300 border-t-royal-500" />
          <p className="font-semibold text-navy-900">Loading available times…</p>
          <p className="max-w-xs px-4 text-center text-sm text-muted">This can take a few seconds.</p>
        </div>
      )}
    </div>
  );
}

function Progress({ step }: { step: number }) {
  const labels = ["Location", "Car & service", "Time & book"];
  return (
    <ol className="grid grid-cols-3 gap-2" aria-label={`Step ${step} of 3`}>
      {labels.map((label, i) => {
        const n = i + 1;
        const state = n < step ? "done" : n === step ? "current" : "todo";
        return (
          <li key={label} aria-current={state === "current" ? "step" : undefined}>
            <span
              className={`block h-1.5 rounded-full ${
                state === "todo" ? "bg-silver-100" : "bg-gradient-to-r from-navy-900 to-royal-500"
              }`}
            />
            <span className={`mt-2 block text-xs font-semibold sm:text-sm ${state === "todo" ? "text-muted" : "text-navy-900"}`}>
              <span className="text-royal-600">{n}.</span> {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function StepCard({
  n,
  title,
  done,
  locked,
  sectionRef,
  children,
}: {
  n: number;
  title: string;
  done?: boolean;
  locked?: boolean;
  sectionRef?: React.Ref<HTMLElement>;
  children: ReactNode;
}) {
  return (
    <section
      ref={sectionRef}
      aria-labelledby={`step-${n}`}
      className={`scroll-mt-24 rounded-3xl border bg-white p-5 shadow-lg shadow-navy-900/5 transition-opacity sm:p-7 ${
        locked ? "border-silver-100 opacity-90" : "border-silver-300/70"
      }`}
    >
      <h2 id={`step-${n}`} className="flex items-center gap-3 text-lg font-bold text-navy-900 sm:text-xl">
        <span
          aria-hidden
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm ${
            done ? "bg-royal-600 text-white" : "bg-silver-100 text-navy-900"
          }`}
        >
          {done ? "✓" : n}
        </span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function CoverageNote({ coverage }: { coverage: Coverage }) {
  const extended = coverage.status === "extended";
  return (
    <div className="rounded-xl bg-sky-200/25 p-4 text-navy-900">
      <p className="font-bold">
        ✓ We cover {coverage.town}. {extended ? `+${usd(travelFee.extended)} travel` : "Free travel"}
        {extended && <span className="font-normal"> (waived for 2+ cars)</span>}
      </p>
      <p className="mt-1">
        <span className="font-semibold">Your service window:</span> {windowText(coverage.window)}, {bookingRules.days}
      </p>
    </div>
  );
}

function TierOption({ tier, checked, onSelect }: { tier: Tier; checked: boolean; onSelect: () => void }) {
  return (
    <label
      className={`relative flex cursor-pointer flex-col rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-royal-500 has-[:focus-visible]:ring-offset-2 ${
        checked ? "border-royal-500 bg-sky-200/25 ring-1 ring-royal-500" : "border-silver-300/70 hover:border-royal-500/50"
      }`}
    >
      <input type="radio" name="tier" checked={checked} onChange={onSelect} className="sr-only" />
      <span className="flex items-baseline justify-between gap-3">
        <span className="font-bold text-navy-900">{tier.name}</span>
        <span className="text-lg font-extrabold text-navy-900">{usd(tier.price)}</span>
      </span>
      <span className="mt-1 text-xs text-muted">Up to {tier.quarts} qt · {tier.fits}</span>
      {checked && (
        <span aria-hidden className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-royal-600 text-xs text-white">
          ✓
        </span>
      )}
    </label>
  );
}

function CarStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const max = bookingRules.maxCarsOnline;
  const btn =
    "flex h-12 w-12 items-center justify-center rounded-xl border border-silver-300 text-xl font-bold text-navy-900 transition-colors hover:border-royal-500 disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div className="mt-3 flex items-center gap-3">
      <button type="button" aria-label="Fewer cars" className={btn} disabled={value <= 1} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite" className="w-16 text-center text-2xl font-extrabold text-navy-900">
        {value}
      </output>
      <button type="button" aria-label="More cars" className={btn} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
      {value >= max && <span className="text-xs text-muted">More? Call us for a fleet quote.</span>}
    </div>
  );
}

function Summary({
  zip,
  coverage,
  tier,
  cars,
  extras,
  onPickTime,
}: {
  zip: string;
  coverage: Coverage;
  tier: Tier;
  cars: number;
  extras: string[];
  onPickTime: () => void;
}) {
  const est = estimate(tier, cars, coverage, extras);
  const body = smsBody({ zip, coverage, tier, cars, addOns: extras, total: est.total, isFrom: est.isFrom });

  return (
    <div>
      <dl className="space-y-1.5 text-sm">
        <Row label="Location" value={`${coverage.town} ${zip}`} />
        <Row label="Window" value={windowText(coverage.window)} />
      </dl>

      <dl className="mt-4 space-y-1.5 border-t border-silver-100 pt-4 text-sm">
        {est.lines.map((l) => (
          <div key={l.label} className="flex justify-between gap-4">
            <dt className="text-muted">
              {l.label}
              {l.note && <span className="text-xs"> · {l.note}</span>}
            </dt>
            <dd className="shrink-0 font-semibold tabular-nums text-navy-900">
              {l.amount < 0 ? `−${usd(-l.amount)}` : usd(l.amount)}
            </dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 border-t border-silver-100 pt-3">
          <dt className="font-bold text-navy-900">Estimated total</dt>
          <dd className="text-2xl font-extrabold tabular-nums text-navy-900">
            {est.isFrom && <span className="mr-1 text-sm font-semibold text-muted">from</span>}
            {usd(est.total)}
          </dd>
        </div>
      </dl>
      <p className="mt-1 text-xs text-muted">
        {est.isFrom && "Add-ons are priced for your car and confirmed before we fit them. "}
        Plus sales tax. Final price confirmed after a VIN check. Pay after the service: cash, Zelle or card.
      </p>

      {acuity ? (
        <button
          type="button"
          onClick={onPickTime}
          className="btn-shine mt-5 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-royal-600 font-semibold text-white shadow-xl shadow-royal-600/25"
        >
          <CalendarIcon />
          Pick your time
        </button>
      ) : (
        <a
          href={smsHref(body)}
          className="btn-shine mt-5 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-royal-600 font-semibold text-white shadow-xl shadow-royal-600/25"
        >
          <CalendarIcon />
          Book Now
        </a>
      )}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <a
          href={whatsappHref(body)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#25D366]/50 bg-[#25D366]/10 text-sm font-semibold text-[#128C7E] transition-colors hover:bg-[#25D366]/20"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a
          href={site.phoneHref}
          className="flex h-12 items-center justify-center gap-2 rounded-xl border border-navy-900/15 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
        >
          Call us
        </a>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        {acuity
          ? `Choose a ${windowText(coverage.window)} time in the calendar below. Prefer to chat? WhatsApp opens with these details filled in.`
          : "Book Now opens a text to us, and WhatsApp opens a chat, with these details filled in. Add your preferred day and time and we'll confirm."}{" "}
        Same-day bookings need {bookingRules.sameDayNoticeHours} hours&apos; notice.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-semibold text-navy-900">{value}</dd>
    </div>
  );
}

function ContactButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={site.phoneHref}
        className="inline-flex h-11 items-center rounded-xl bg-navy-900 px-5 text-sm font-semibold text-white hover:bg-navy-800"
      >
        Call {site.phoneDisplay}
      </a>
      <a
        href={site.phoneHref.replace("tel:", "sms:")}
        className="inline-flex h-11 items-center rounded-xl border border-navy-900/15 px-5 text-sm font-semibold text-navy-900 hover:border-royal-500"
      >
        Text us
      </a>
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#25D366]/50 bg-[#25D366]/10 px-5 text-sm font-semibold text-[#128C7E] hover:bg-[#25D366]/20"
      >
        <WhatsAppIcon className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16v14H4V6Zm0 4h16M8 3v4m8-4v4" />
    </svg>
  );
}
