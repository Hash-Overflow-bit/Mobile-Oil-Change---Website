import { site } from "@/lib/site";
import BookButton from "@/components/BookButton";

// Simple line icons drawn inline: no image requests.
const icons = {
  calendar: (
    <path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 9 2 2 4-4" />
  ),
  van: (
    <path d="M2 16V8a2 2 0 0 1 2-2h10v10M14 9h4l3 4v3h-2M2 16h2m5 0h5M6.5 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
  ),
  check: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-4-9 3 3 5-6" />,
};

const steps = [
  {
    number: "01",
    icon: icons.calendar,
    title: "Book online",
    text: "Tell us your car (year, make, model or VIN) and pick a time slot in your area.",
  },
  {
    number: "02",
    icon: icons.van,
    title: "We come to you",
    text: "We confirm your oil spec, then arrive at your driveway, office or lot with the exact parts for your car.",
  },
  {
    number: "03",
    icon: icons.check,
    title: "Drive away",
    text: "Fresh OEM-spec oil, a new filter and a service-light reset. We wash your car while the oil drains, then send your digital service record.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="bg-[#F5F7FA] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">How it works</p>
          <h2
            id="how-it-works-title"
            className="mt-3 text-balance text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy-900"
          >
            Three steps.{" "}
            <span className="text-gradient-blue inline-block">No waiting room.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Book in two minutes. We bring the oil, the filter and the tools; you keep your day.
          </p>
        </div>

        <div className="relative mt-14 lg:mt-16">
          {/* Dashed connector behind the cards (desktop); shows through the gaps between them */}
          <div aria-hidden className="pointer-events-none absolute left-[12%] right-[12%] top-14 hidden border-t-2 border-dashed border-royal-500/35 lg:block" />

        <ol className="grid gap-6 md:grid-cols-3 md:gap-5 lg:gap-10">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative z-10 rounded-2xl border border-silver-300/70 bg-white p-6 shadow-lg shadow-navy-900/5 transition duration-300 hover:-translate-y-1 hover:border-royal-500/50 hover:shadow-xl hover:shadow-navy-900/10 lg:p-8 after:absolute after:-bottom-6 after:left-12 after:h-6 after:border-l-2 after:border-dashed after:border-royal-500/35 last:after:hidden md:after:hidden"
            >
              <div className="flex items-start justify-between">
                <span className="text-gradient-blue text-5xl font-extrabold leading-none tracking-tight">{step.number}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-200/40 text-royal-600">
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {step.icon}
                  </svg>
                </span>
              </div>
              <h3 className="mt-8 text-xl font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <BookButton />
          <p className="flex items-center gap-2 text-sm text-muted">
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 text-royal-500" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {site.hours} · {site.area.replace(", NY", "")}
          </p>
        </div>
      </div>
    </section>
  );
}
