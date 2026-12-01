// Business details used across the site.
// TODO: email still to confirm.
export const site = {
  name: "European Mobile Lube",
  tagline: "Luxury vehicle care at your doorstep",
  // Primary number (Westchester 914) — shown in the header, buttons and ZIP checker.
  phoneDisplay: "(914) 510-7716",
  phoneHref: "tel:+19145107716",
  // Second number — shown in the footer.
  phone2Display: "(646) 652-9547",
  phone2Href: "tel:+16466529547",
  // WhatsApp chat goes to the second number.
  whatsappHref: "https://wa.me/16466529547",
  // PLACEHOLDER: replace with the real inbox before launch (mail to this address may bounce).
  email: "info@europeanmobilelube.com",
  address: {
    street: "23 Saw Mill River Road",
    city: "Yonkers",
    region: "NY",
  },
  bookHref: "/book",
  area: "Westchester County, NY",
  hours: "Mon–Sat, 8 AM – 6 PM",
  nav: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Roadside", href: "/#roadside" },
    { label: "Service Areas", href: "/#service-area" },
    { label: "Why Us", href: "/#why-trust-us" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
