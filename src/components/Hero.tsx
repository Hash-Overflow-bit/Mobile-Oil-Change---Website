import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { tiers } from "@/lib/pricing";
import { roadsideServices } from "@/lib/roadside";
import { zoneRadiusMiles } from "@/lib/serviceArea";
import { servicePath } from "@/lib/services";

const fromPrice = Math.min(...tiers.map((t) => t.price));
const roadsideFrom = roadsideServices[0].price;
import BookButton from "@/components/BookButton";
// Static imports: Next knows each photo's size at build time and generates a tiny blurred preview,
// so a tile is never an empty box while the full photo downloads.
import drivewayPhoto from "@/assets/hero/oil-change-driveway.webp";
import engineBayPhoto from "@/assets/hero/engine-bay.webp";
import engineDetailPhoto from "@/assets/hero/engine-detail.webp";

const trustPoints = ["Free waterless wash", "OEM-spec oil & filters", `$0 travel within ${zoneRadiusMiles.core} mi`, "Fully insured"];

// Makes with their own page link to it.
const makes: { name: string; slug?: string }[] = [
  { name: "BMW", slug: "bmw-oil-change" },
  { name: "Mercedes-Benz", slug: "mercedes-oil-change" },
  { name: "Audi", slug: "audi-oil-change" },
  { name: "VW", slug: "volkswagen-oil-change" },
  { name: "Porsche", slug: "porsche-oil-change" },
  { name: "Sprinter", slug: "sprinter-oil-change" },
  { name: "Volvo" },
  { name: "MINI" },
  { name: "Land Rover" },
];

type PhotoTileProps = {
  photo: StaticImageData;
  alt: string;
  ratio: string; // Tailwind aspect class, so the tile reserves its space before the image loads
  sizes: string;
  caption?: string;
  position?: string;
  priority?: boolean; // above the fold: preload with high priority instead of lazy-loading
  className?: string;
};

function PhotoTile({ photo, alt, ratio, sizes, caption, position = "object-center", priority = false, className = "" }: PhotoTileProps) {
  return (
    <figure
      className={`relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-silver-100 shadow-lg shadow-navy-900/10 ${className}`}
    >
      <Image
        src={photo}
        alt={alt}
        placeholder="blur"
        priority={priority}
        quality={85}
        sizes={sizes}
        className={`${ratio} ${position} h-auto w-full object-cover`}
      />
      {caption && (
        <figcaption className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold leading-tight text-navy-900 sm:bottom-3 sm:left-3 sm:px-3">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// Masonry ("Pinterest") grid: CSS columns, tiles keep their own heights.
// Desktop: one photo per column at three different heights. Mobile: two photos side by side (close-up hidden).
function PhotoGrid() {
  const colSizes = "(min-width: 1360px) 240px, (min-width: 1024px) 18vw, 46vw";
  return (
    <div className="columns-2 gap-4 lg:columns-3">
      <PhotoTile
        photo={drivewayPhoto}
        alt="Technicians checking the engine of a red BMW with the hood open"
        ratio="aspect-[4/5]"
        position="object-[70%_50%]"
        sizes={colSizes}
        caption="Service at your location"
        priority
      />

      <PhotoTile
        photo={engineBayPhoto}
        alt="Clean BMW six-cylinder engine bay with the hood open"
        ratio="aspect-[2/3]"
        sizes={colSizes}
        caption="OEM-spec oil"
        priority
      />

      <PhotoTile
        photo={engineDetailPhoto}
        alt="Close-up of a BMW engine cover and oil filler cap"
        ratio="aspect-square"
        sizes={colSizes}
        caption="Correct filter, every time"
        className="hidden lg:block"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 pb-24 pt-10 sm:px-6 lg:px-10 lg:pt-14">
      {/* Staggered headline: line 1 left, line 2 right. The intro always sits below it: in the gap it overlapped line 1 once the copy grew. */}
      <div className="relative">
        <h1 className="whitespace-nowrap text-[clamp(2rem,10.5vw,7rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.045em] text-navy-900">
          <span className="mb-4 block whitespace-normal text-[clamp(0.95rem,2.2vw,1.35rem)] font-semibold normal-case leading-snug tracking-normal text-royal-600 sm:mb-5">
            Mobile oil change for European cars in Westchester, NY
          </span>{" "}
          <span className="block">Oil Changes</span>{" "}
          <span className="block text-right">
            At your <span className="text-gradient-blue">door.</span>
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          OEM-approved synthetic oil, the correct filter, a service-light reset and a free waterless wash, at your
          home, office or fleet lot across {site.area.replace(", NY", "")}. Skip the dealer.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
        <BookButton />
        <Link
          href="/#pricing"
          className="inline-flex h-13 items-center rounded-xl border border-silver-300 px-6 font-semibold text-navy-900 transition-colors hover:border-royal-500 hover:text-royal-600"
        >
          See pricing
        </Link>
      </div>

      {/* Roadside: emergencies call, they don't book */}
      <a
        href={site.phoneHref}
        className="mt-5 inline-flex max-w-full items-center gap-3 rounded-full bg-navy-900/[0.04] py-2 pl-2 pr-4 text-sm text-ink transition-colors hover:bg-navy-900/[0.08]"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-royal-500 to-navy-800 text-white">
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
          </svg>
        </span>
        <span>
          <span className="font-semibold text-navy-900">Stuck?</span> Roadside help from {roadsideFrom}.{" "}
          <span className="whitespace-nowrap font-semibold text-royal-600">Call {site.phoneDisplay}</span>
        </span>
      </a>

      {/* Price + trust points (left) and Pinterest-style photo grid (right) */}
      <div className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">Flat-rate · All-in</p>
          <p className="mt-2 text-5xl font-extrabold tracking-tight text-navy-900 sm:text-6xl">From ${fromPrice}</p>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Oil, filter, labor, reset, a waterless wash and travel within {zoneRadiusMiles.core} miles included.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {trustPoints.map((point) => (
              <li key={point} className="rounded-full bg-silver-100 px-3.5 py-1.5 text-sm font-medium text-ink">
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">We service</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {makes.map((make) => (
              <li key={make.name}>
                {make.slug ? (
                  <Link
                    href={servicePath(make.slug)}
                    className="inline-flex min-h-11 items-center rounded-full bg-silver-100 px-4 text-sm font-semibold text-navy-900 underline decoration-royal-500/40 underline-offset-4 transition-colors hover:bg-sky-200/50 hover:text-royal-600"
                  >
                    {make.name}
                  </Link>
                ) : (
                  <span className="inline-flex min-h-11 items-center rounded-full bg-silver-100 px-4 text-sm font-semibold text-navy-900">
                    {make.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <PhotoGrid />
      </div>
    </section>
  );
}
