import { SectionHeading } from "@/components/town/TownBits";
import { faqJsonLd } from "@/lib/seo";

export default function FaqList({ title, faqs }: { title: string; faqs: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby="faq-title" className="mx-auto max-w-[1360px] px-4 pb-20 sm:px-6 lg:px-10 lg:pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)).replace(/</g, "\\u003c") }} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionHeading id="faq-title">{title}</SectionHeading>
        <div className="divide-y divide-silver-100 border-y border-silver-100">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-royal-500 transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
