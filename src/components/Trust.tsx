import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import pouringOil from "@/assets/trust/pouring-oil.webp";
import technicianEngine from "@/assets/trust/technician-engine.webp";
import underbodyCheck from "@/assets/trust/underbody-check.webp";

// Inline line icons (24×24, stroke = currentColor)
const icons = {
  shield: <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" />,
  drop: <path d="M12 3s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11Zm-2.5 11.5a2.5 2.5 0 0 0 2.5 2.5" />,
  doc: <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7l-4-4Zm0 0v4h4M9 12h6M9 16h4" />,
  recycle: <path d="M4 12a8 8 0 0 1 14-5.3L20 9m0-5v5h-5m5 3a8 8 0 0 1-14 5.3L4 15m0 5v-5h5" />,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-.4-.4-2.1 2.5-2.5Z" />,
  card: <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 3h18M7 15h4" />,
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12ZM8.5 12h.01M12 12h.01M15.5 12h.01" />,
};

const points = [
  { icon: icons.shield, title: "Fully insured", text: "Commercial general liability coverage on every job." },
  {
    icon: icons.drop,
    title: "OEM-approved oil only",
    text: "BMW LL-01, VW 502/504, MB 229.5 — matched to your car's spec, not just the viscosity.",
  },
  {
    icon: icons.doc,
    title: "Warranty-safe records",
    text: "A digital service record after every visit. Under the Magnuson-Moss Act, your warranty stays intact.",
  },
  { icon: icons.recycle, title: "Proper oil disposal", text: "Used oil is sealed and taken to a licensed recycling facility." },
  { icon: icons.wrench, title: "European specialists", text: "We only work on European cars, with the exact filter for your engine." },
  { icon: icons.card, title: "Pay your way", text: "Cash or Zelle once the job is done, or by card online when you book." },
];

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-200/40 text-royal-600">
      <svg aria-hidden viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </span>
  );
}

function Photo({ photo, alt, ratio, sizes, className = "" }: { photo: StaticImageData; alt: string; ratio: string; sizes: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-silver-100 shadow-lg shadow-navy-900/10 ${className}`}>
      <Image src={photo} alt={alt} placeholder="blur" quality={85} sizes={sizes} className={`${ratio} h-auto w-full object-cover`} />
    </div>
  );
}

export default function Trust() {
  return (
    <section id="why-trust-us" aria-labelledby="trust-title" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">Why trust us</p>
          <h2
            id="trust-title"
            className="mt-3 text-balance text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900"
          >
            Dealer-level care. <span className="text-gradient-blue inline-block">Without the dealer.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            The same OEM-spec oil and filters the dealer uses, done in your driveway by European-car specialists.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          {/* Photos: one wide on top, two tall below */}
          <div className="grid grid-cols-2 gap-4">
            <Photo
              photo={pouringOil}
              alt="Technician in black gloves pouring fresh synthetic oil into an engine"
              ratio="aspect-[3/2]"
              sizes="(min-width: 1360px) 620px, (min-width: 1024px) 46vw, 92vw"
              className="col-span-2"
            />
            <Photo
              photo={technicianEngine}
              alt="Technician leaning into an engine bay with a work light"
              ratio="aspect-[3/4]"
              sizes="(min-width: 1360px) 300px, (min-width: 1024px) 23vw, 46vw"
            />
            <Photo
              photo={underbodyCheck}
              alt="Technician inspecting the underside of a car"
              ratio="aspect-[3/4]"
              sizes="(min-width: 1360px) 300px, (min-width: 1024px) 23vw, 46vw"
            />
          </div>

          {/* Trust points */}
          <ul className="grid gap-4 sm:grid-cols-2">
            {points.map((p) => (
              <li
                key={p.title}
                className="rounded-2xl border border-silver-300/70 bg-white p-6 shadow-lg shadow-navy-900/5 transition duration-300 hover:-translate-y-1 hover:border-royal-500/50 hover:shadow-xl hover:shadow-navy-900/10"
              >
                <Icon>{p.icon}</Icon>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Honest review prompt until real Google reviews exist */}
        <div className="mt-12 flex flex-col gap-6 rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-600 p-7 text-white shadow-2xl shadow-navy-900/20 sm:p-10 md:flex-row md:items-center md:justify-between lg:mt-16">
          <div className="flex gap-5">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-200 sm:flex">
              <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {icons.chat}
              </svg>
            </span>
            <div className="max-w-2xl">
              <p className="text-xl font-bold sm:text-2xl">New to Westchester. Help us earn our first reviews.</p>
              <p className="mt-2 leading-relaxed text-silver-300">
                After your service we&apos;ll text you a link to review us on Google. Honest feedback helps your neighbors
                choose, and helps us get better.
              </p>
            </div>
          </div>
          <Link
            href={site.bookHref}
            className="btn-shine inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 font-semibold text-navy-900"
          >
            Book your first service
            <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
