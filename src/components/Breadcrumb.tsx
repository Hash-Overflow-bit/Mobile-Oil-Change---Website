import Link from "next/link";

/** Two-level breadcrumb: Home / current page. */
export default function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="inline-block py-1 hover:text-navy-900">
            Home
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li aria-current="page" className="font-medium text-navy-900">
          {current}
        </li>
      </ol>
    </nav>
  );
}
