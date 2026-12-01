import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { effectiveDate, policies, type PolicyKey } from "@/lib/legal";

export type LegalSection = { id: string; title: string; content: ReactNode };

type Props = {
  policy: PolicyKey;
  title: string;
  intro: ReactNode;
  summary: string[];
  sections: LegalSection[];
};

const num = (i: number) => String(i + 1).padStart(2, "0");

function Toc({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="space-y-0.5 text-sm">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="flex gap-3 rounded-lg px-3 py-2 text-muted transition-colors hover:bg-silver-100 hover:text-navy-900"
          >
            <span className="w-5 shrink-0 tabular-nums text-royal-600">{num(i)}</span>
            <span>{s.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

// Shared layout for Terms, Privacy and Cancellation: calm typography, numbered sections,
// sticky contents list on desktop and a collapsible one on phones.
export default function LegalPage({ policy, title, intro, summary, sections }: Props) {
  const others = policies.filter((p) => p.key !== policy);

  return (
    <>
      {/* Title band */}
      <div className="border-b border-silver-100 bg-[#F5F7FA]">
        <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="inline-block py-1 hover:text-navy-900">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>Legal</li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-medium text-navy-900">
                {title}
              </li>
            </ol>
          </nav>
          <h1 className="mt-5 max-w-3xl text-balance text-[clamp(2.1rem,5.5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900">
            {title}
          </h1>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
            <span>
              <span className="font-semibold text-navy-900">Effective:</span> {effectiveDate}
            </span>
            <span>
              <span className="font-semibold text-navy-900">Last updated:</span> {effectiveDate}
            </span>
          </p>
          <div className="mt-6 max-w-3xl text-base leading-relaxed text-ink sm:text-lg">{intro}</div>
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          {/* Contents: collapsible on phones, sticky column on desktop */}
          <aside>
            <details className="group rounded-2xl border border-silver-300/70 lg:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                On this page
                <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="border-t border-silver-100 p-2">
                <Toc sections={sections} />
              </div>
            </details>

            <div className="sticky top-28 hidden lg:block">
              <p className="px-3 text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">On this page</p>
              <div className="mt-3">
                <Toc sections={sections} />
              </div>
              <p className="mt-8 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">Other policies</p>
              <ul className="mt-2 text-sm">
                {others.map((p) => (
                  <li key={p.key}>
                    <Link href={p.href} className="block rounded-lg px-3 py-2 font-medium text-navy-900 hover:bg-silver-100">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <article className="min-w-0 max-w-[72ch]">
            {/* Plain-English summary */}
            <section aria-labelledby="summary-title" className="rounded-2xl border border-royal-500/20 bg-sky-200/20 p-6 sm:p-8">
              <h2 id="summary-title" className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">
                The short version
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink">
                {summary.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-500" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">
                This summary is for convenience. The full text below is what applies.
              </p>
            </section>

            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="border-b border-silver-100 py-10 last:border-b-0 sm:py-12">
                <h2 id={`${s.id}-title`} className="flex items-baseline gap-4 text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
                  <span className="text-sm font-semibold tabular-nums text-royal-600">{num(i)}</span>
                  {s.title}
                </h2>
                <div className="legal-prose mt-5">{s.content}</div>
              </section>
            ))}

            {/* Contact card */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-silver-300 sm:p-8">
              <h2 className="text-lg font-bold text-white">Questions about this policy?</h2>
              <p className="mt-2 text-sm leading-relaxed">We&apos;re a local business and a real person will answer.</p>
              <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-200">Phone</dt>
                  <dd className="mt-1">
                    <a href={site.phoneHref} className="inline-block py-1 font-semibold text-white hover:text-sky-200">
                      {site.phoneDisplay}
                    </a>
                    <br />
                    <a
                      href={site.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 py-1 hover:text-sky-200"
                    >
                      {site.phone2Display}
                      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                      <span className="text-[#25D366]">WhatsApp</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-200">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${site.email}`} className="inline-block break-all py-1 hover:text-sky-200">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-200">Mail</dt>
                  <dd className="mt-1">
                    <address className="not-italic">
                      {site.name}, {site.address.street}, {site.address.city}, {site.address.region}
                    </address>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Related policies (phones and tablets; desktop has them in the sidebar) */}
            <div className="mt-12 lg:hidden">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">Other policies</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {others.map((p) => (
                  <li key={p.key}>
                    <Link
                      href={p.href}
                      className="block h-full rounded-2xl border border-silver-300/70 p-5 transition-colors hover:border-royal-500/50"
                    >
                      <span className="font-semibold text-navy-900">{p.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{p.blurb}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
