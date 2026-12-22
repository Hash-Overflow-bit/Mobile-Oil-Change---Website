import Image from "next/image";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Link from "next/link";
import { site } from "@/lib/site";
import MobileMenu from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";

function ArrowIcon() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
    </svg>
  );
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-silver-100 bg-white">
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-6 px-4 max-[399px]:gap-3 max-[399px]:px-3 sm:px-6 lg:px-10">
        {/* Logo: full badge + readable wordmark */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3" aria-label={`${site.name} home`}>
          <Image src="/brand/eml-badge.svg" alt="" width={56} height={56} priority className="h-11 w-11 max-[399px]:h-10 max-[399px]:w-10 sm:h-14 sm:w-14" />
          <span className="whitespace-nowrap leading-none max-[359px]:hidden">
            <span className="block text-[10px] font-semibold tracking-[0.3em] text-royal-600">QUICK</span>
            <span className="block text-base font-extrabold tracking-tight text-navy-900 max-[399px]:text-sm sm:text-xl">Mobile Euro Lube</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks variant="desktop" />
        </nav>

        <div className="flex items-center gap-2 sm:gap-6">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 whitespace-nowrap py-2.5 font-semibold text-royal-600 transition-colors hover:text-navy-900 md:flex lg:hidden xl:flex"
          >
            <PhoneIcon />
            {site.phoneDisplay}
          </a>
          <Link
            href={site.bookHref}
            className="btn-shine inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-navy-900 to-royal-600 px-3.5 text-sm font-semibold text-white shadow-lg shadow-royal-600/20 max-[399px]:px-3 sm:h-12 sm:px-5 sm:text-base"
          >
            <ArrowIcon />
            Book Now
          </Link>

          {/* Mobile menu: closes after a link is tapped */}
          <MobileMenu>
            <nav
              aria-label="Mobile"
              className="absolute right-0 top-14 w-64 rounded-2xl border border-silver-100 bg-white p-3 shadow-xl"
            >
              <NavLinks variant="mobile" />
              <ul className="mt-1 flex flex-col border-t border-silver-100 pt-1">
                <li>
                  <a href={site.phoneHref} className="flex items-center gap-2 rounded-lg px-3 py-3 font-semibold text-royal-600 hover:bg-silver-100">
                    <PhoneIcon />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg px-3 py-3 font-semibold text-[#128C7E] hover:bg-silver-100"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp us
                  </a>
                </li>
              </ul>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
