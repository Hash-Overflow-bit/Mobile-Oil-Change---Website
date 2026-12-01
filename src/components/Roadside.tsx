import { site } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { roadside, roadsideServices, type RoadsideService } from "@/lib/roadside";
import { discounts } from "@/lib/pricing";

// Inline line icons (24×24, stroke = currentColor)
const icons: Record<RoadsideService["id"], React.ReactNode> = {
  jump: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  tire: (
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-13v5m0 8v5M3 12h5m8 0h5" />
  ),
  fuel: <path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10m0 3h2a2 2 0 0 1 2 2v2a1.5 1.5 0 0 0 3 0V9l-3-3" />,
  lockout: <path d="M6 11V8a6 6 0 1 1 12 0M5 11h14v10H5V11Zm7 4v2" />,
  battery: <path d="M3 8h18v12H3V8Zm4-3v3m10-3v3M7 14h3m4 0h4m-2-2v4" />,
};

function ServiceIcon({ id }: { id: RoadsideService["id"] }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-200">
      <svg aria-hidden viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {icons[id]}
      </svg>
    </span>
  );
}

const smsHref = site.phoneHref.replace("tel:", "sms:");
const waHref = `${site.whatsappHref}?text=${encodeURIComponent("Hi, I need roadside help. My location: ")}`;

export default function Roadside() {
  return (
    <section id="roadside" aria-labelledby="roadside-title" className="relative isolate overflow-hidden bg-navy-950 py-20 text-silver-300 lg:py-28">
      {/* Soft blue glow, decorative */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-royal-500/20 blur-3xl"
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">Emergency roadside</p>
            <h2
              id="roadside-title"
              className="mt-3 text-balance text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white"
            >
              Stuck? <span className="text-gradient-light inline-block">We&apos;ll come to you.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed sm:text-lg">
              Dead battery, flat tire, empty tank or keys locked inside. We know European cars, from trunk-mounted
              batteries to wheel locks, and we reach you fast across southern Westchester.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <a
              href={site.phoneHref}
              className="btn-shine inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-white px-6 font-semibold text-navy-900"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
              </svg>
              Call {site.phoneDisplay}
            </a>
            <a
              href={smsHref}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 font-semibold text-white transition-colors hover:border-sky-400 hover:text-sky-200"
            >
              Text us your location
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-[#25D366]/50 px-6 font-semibold text-[#25D366] transition-colors hover:bg-[#25D366]/10"
            >
              <WhatsAppIcon />
              WhatsApp your location
            </a>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {roadsideServices.map((s) => (
            <li
              key={s.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-sky-400/40 hover:bg-white/[0.07]"
            >
              <div className="flex items-start justify-between gap-4">
                <ServiceIcon id={s.id} />
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200">{s.tag}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">{s.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed">{s.scope}</p>
              <p className="mt-5 text-2xl font-extrabold tracking-tight text-white">{s.price}</p>
            </li>
          ))}

          {/* Pricing rules */}
          <li className="rounded-2xl bg-gradient-to-br from-royal-600 to-navy-800 p-6 text-white">
            <h3 className="text-lg font-bold">Good to know</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-sky-200">
              <li>
                <span className="font-semibold text-white">Base price</span> within {roadside.baseRadiusMiles} miles of
                Yonkers. +${roadside.extendedFee} for {roadside.baseRadiusMiles}–{roadside.maxRadiusMiles} miles; further
                out, call for a quote.
              </li>
              <li>
                <span className="font-semibold text-white">+${roadside.afterHoursFee}</span> after hours or on Sunday.
                After-hours dispatch on request.
              </li>
              <li>
                <span className="font-semibold text-white">${roadside.deposit} Zelle deposit</span> to dispatch, credited
                to your total and refunded if you cancel before we set off.
              </li>
              <li>
                <span className="font-semibold text-white">Save ${discounts.roadsideBundle}</span> when you add an oil
                change.
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
}
