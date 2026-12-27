import Image from "next/image";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Link from "next/link";
import { site } from "@/lib/site";
import { tiers } from "@/lib/pricing";
import { roadsideServices } from "@/lib/roadside";
import { carServices, roadsidePath, servicePath } from "@/lib/services";

const year = new Date().getFullYear();

const companyLinks = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Roadside", href: "/#roadside" },
  { label: "Service Areas", href: "/#service-area" },
  { label: "Why Us", href: "/#why-trust-us" },
  { label: "Book Now", href: site.bookHref },
];

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ContactIcon({ d }: { d: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const iconPaths = {
  phone:
    "M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  mail: "M4 6h16v12H4V6Zm0 0 8 6 8-6",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
};

const headingClass = "text-xs font-semibold uppercase tracking-[0.2em] text-white";
const linkClass = "inline-block py-2 transition-colors hover:text-sky-200";

export default function SiteFooter() {
  return (
    <footer id="contact" className="overflow-hidden bg-navy-950 text-silver-300">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Final call to action */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div className="max-w-2xl">
            <h2 className="text-balance text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
              Your next oil change, <span className="text-gradient-light inline-block">in your driveway.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg">Book in two minutes. We confirm within 1–2 hours.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={site.bookHref}
              className="btn-shine inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-white px-6 font-semibold text-navy-900"
            >
              Book Your Oil Change
              <Arrow />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 font-semibold text-white transition-colors hover:border-sky-400 hover:text-sky-200"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d={iconPaths.phone} />
              </svg>
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/brand/eml-badge.svg" alt="" width={72} height={72} className="h-[72px] w-[72px]" />
              <span className="leading-none">
                <span className="block text-[10px] font-semibold tracking-[0.3em] text-sky-400">QUICK</span>
                <span className="block text-xl font-extrabold tracking-tight text-white">Mobile Euro Lube</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Mobile full-synthetic oil changes and roadside help for European cars, across{" "}
              {site.area.replace(", NY", "")}.
            </p>
          </div>

          <nav aria-label="Services">
            <h3 className={headingClass}>Services</h3>
            <ul className="mt-3 text-sm">
              {carServices.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s.slug)} className={linkClass}>
                    {s.name} oil change · from ${tiers.find((t) => t.id === s.models[0].tierId)?.price}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={roadsidePath} className={linkClass}>
                  Roadside assistance · from {roadsideServices[0].price}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className={headingClass}>Company</h3>
            <ul className="mt-3 text-sm">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h3 className={headingClass}>Contact</h3>
            <ul className="mt-3 text-sm">
              <li className="flex gap-3">
                <ContactIcon d={iconPaths.phone} />
                <span className="flex flex-col gap-1">
                  <a href={site.phoneHref} className={`font-semibold text-white ${linkClass}`}>
                    {site.phoneDisplay}
                  </a>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-white"
                  >
                    {site.phone2Display}
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span className="text-[#25D366]">WhatsApp</span>
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <ContactIcon d={iconPaths.mail} />
                <a href={`mailto:${site.email}`} className={`break-all ${linkClass}`}>
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <ContactIcon d={iconPaths.clock} />
                <span>
                  {site.hours}
                  <br />
                  Roadside after hours on request
                </span>
              </li>
              <li className="flex gap-3">
                <ContactIcon d={iconPaths.pin} />
                <address className="not-italic">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region}
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}, a trade name of {site.legalName}. Fully insured.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
            <Link href="/privacy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={linkClass}>
              Terms &amp; Conditions
            </Link>
            <Link href="/cancellation-policy" className={linkClass}>
              Cancellation Policy
            </Link>
            <Link href="/es" hrefLang="es" lang="es" className={linkClass}>
              Español
            </Link>
          </nav>
        </div>
      </div>

      {/* Giant faint wordmark, cut off by the page edge */}
      <div
        aria-hidden
        className="pointer-events-none -mb-[0.32em] select-none text-center text-[clamp(8rem,34vw,30rem)] font-extrabold leading-[0.8] tracking-[-0.06em]"
        style={{
          background: "linear-gradient(180deg, rgb(191 224 255 / 0.16), rgb(191 224 255 / 0.02))",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        QMEL
      </div>
    </footer>
  );
}
