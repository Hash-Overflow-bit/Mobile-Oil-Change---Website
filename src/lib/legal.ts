// Shared facts for the legal pages. Update effectiveDate whenever any policy text changes.
export const effectiveDate = "November 27, 2026";

export type PolicyKey = "terms" | "privacy" | "cancellation";

export const policies: { key: PolicyKey; href: string; title: string; blurb: string }[] = [
  {
    key: "terms",
    href: "/terms",
    title: "Terms & Conditions",
    blurb: "The agreement that covers booking, service at your location, pricing, payment, roadside calls and text messages.",
  },
  {
    key: "privacy",
    href: "/privacy",
    title: "Privacy Policy",
    blurb: "What information we collect, why we need it, who we share it with, and the choices you have.",
  },
  {
    key: "cancellation",
    href: "/cancellation-policy",
    title: "Cancellation & Refund Policy",
    blurb: "How to reschedule or cancel, late-cancellation and weather rules, roadside deposits and refunds.",
  },
];
