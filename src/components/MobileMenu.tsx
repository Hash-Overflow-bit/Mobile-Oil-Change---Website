"use client";

import { useRef } from "react";

// <details> dropdown that closes itself when a link inside is tapped,
// so jumping to a section doesn't leave the menu covering it.
export default function MobileMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={ref}
      className="group relative lg:hidden"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) ref.current?.removeAttribute("open");
      }}
    >
      <summary
        aria-label="Open menu"
        className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-silver-300 text-navy-900 [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          <path className="hidden group-open:block" d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
        </svg>
      </summary>
      {children}
    </details>
  );
}
