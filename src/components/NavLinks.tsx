"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// "/#pricing" -> "pricing". Contact has its own page, but on the homepage it still lights up at the footer (id="contact").
const sectionId = (href: string) => href.split("#")[1] ?? href.slice(1);
const sectionIds = site.nav.map((item) => sectionId(item.href));

// Which homepage section is under the header right now ("scroll spy").
// Cheap: one passive scroll listener, at most one layout read per animation frame.
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35; // a section counts once its top passes 35% of the screen
      let current: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom the footer (Contact) may never reach the line, so pick it explicitly.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = sectionIds[sectionIds.length - 1];
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return active;
}

export default function NavLinks({ variant }: { variant: "desktop" | "mobile" }) {
  const pathname = usePathname();
  const active = useActiveSection(pathname === "/");

  return (
    <ul
      className={
        variant === "desktop"
          ? "flex items-center gap-6 whitespace-nowrap text-[13px] font-semibold uppercase tracking-wide xl:gap-9"
          : "flex flex-col"
      }
    >
      {site.nav.map((item) => {
        const isActive = active === sectionId(item.href) || pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={
                variant === "desktop"
                  ? `nav-link transition-colors hover:text-royal-600 ${isActive ? "is-active text-royal-600" : "text-ink"}`
                  : `flex items-center gap-3 rounded-lg px-3 py-3 font-semibold transition-colors ${
                      isActive ? "bg-sky-200/40 text-royal-600" : "text-ink hover:bg-silver-100"
                    }`
              }
            >
              {variant === "mobile" && (
                <span
                  aria-hidden
                  className={`h-4 w-0.5 rounded-full transition-colors ${isActive ? "bg-royal-500" : "bg-transparent"}`}
                />
              )}
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
