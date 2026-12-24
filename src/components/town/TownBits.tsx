import Link from "next/link";
import { site } from "@/lib/site";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${light ? "text-sky-200" : "text-royal-600"}`}>{children}</p>
  );
}

export function SectionHeading({ id, children, light = false }: { id: string; children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      id={id}
      className={`text-balance text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em] ${light ? "text-white" : "text-navy-900"}`}
    >
      {children}
    </h2>
  );
}

/** Dark strip of 3–4 hard facts. Values are short; labels say what they are. */
export function FactStrip({ facts }: { facts: { label: string; value: string; note?: string }[] }) {
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white shadow-2xl shadow-navy-900/25 lg:grid-cols-4">
      {facts.map((f, i) => (
        <div
          key={f.label}
          className={`p-6 sm:p-8 ${i % 2 === 1 ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-white/10" : ""}`}
        >
          <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-200/80">{f.label}</dt>
          <dd className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{f.value}</dd>
          {f.note && <dd className="mt-1 text-sm text-silver-300">{f.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function CtaBand({
  heading,
  body = "Pick your car, see the price, choose a time. You pay after the job is done.",
  bookLabel = "Book your oil change",
  bookHref = site.bookHref,
  callLabel = "Call",
}: {
  heading: React.ReactNode;
  body?: string;
  bookLabel?: string;
  bookHref?: string;
  callLabel?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="px-4 pb-20 sm:px-6 lg:px-10 lg:pb-28">
      <div className="mx-auto max-w-[1360px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-6 py-14 text-white sm:px-12 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <SectionHeading id="cta-title" light>
              {heading}
            </SectionHeading>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-silver-300">
              {body}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={bookHref}
              className="btn-shine inline-flex h-13 items-center gap-2 rounded-xl bg-white px-6 font-semibold text-navy-900"
            >
              {bookLabel}
              <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href={site.phoneHref}
              className="inline-flex h-13 items-center rounded-xl border border-white/25 px-6 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {callLabel} {site.phoneDisplay}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
