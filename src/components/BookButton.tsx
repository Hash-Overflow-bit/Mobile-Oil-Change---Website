import Link from "next/link";
import { site } from "@/lib/site";

// Primary call-to-action used across the homepage sections.
export default function BookButton({ label = "Book Your Oil Change" }: { label?: string }) {
  return (
    <Link
      href={site.bookHref}
      className="btn-shine inline-flex h-13 items-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-royal-600 px-6 font-semibold text-white shadow-xl shadow-royal-600/25"
    >
      {label}
      <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
