// Business details used across the site.

export const site = {
  name: "Quick Mobile Euro Lube",
  legalName: "Sebastian Online Store Corp",
  tagline: "Luxury vehicle care at your doorstep",
  // Primary number (Westchester 914) — shown in the header, buttons and ZIP checker.
  phoneDisplay: "(914) 510-7716",
  phoneHref: "tel:+19145107716",
  // Second number is the WhatsApp line: its links open a WhatsApp chat, not a call (FaceTime on a Mac).
  phone2Display: "(646) 652-9547",
  whatsappHref: "https://wa.me/16466529547",
  email: "info@quickmobileeurolube.com",
  address: {
    street: "23 Saw Mill River Road",
    city: "Yonkers",
    region: "NY",
  },
  bookHref: "/book",
  area: "Westchester County, NY",
  hours: "Mon–Sun, 8 AM – 6 PM",
  nav: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Roadside", href: "/#roadside" },
    { label: "Service Areas", href: "/#service-area" },
    { label: "Why Us", href: "/#why-trust-us" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
