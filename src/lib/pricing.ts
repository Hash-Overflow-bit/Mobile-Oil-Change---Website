// Oil-service tiers, add-ons and discounts. One source of truth for the homepage,
// footer, legal pages and (later) the booking flow. Prices from the client's Dec 2026 booking draft
// V8 follows the same +$30 step as 4-cyl -> 6-cyl. Free wash confirmed by the client.
export type Tier = {
  id: string;
  name: string;
  price: number;
  quarts: number;
  oil: string;
  fits: string;
  included: string[];
  featured?: boolean;
  bookLabel: string;
};

// What every passenger-car service includes. The inspection checklist and digital service record
// are kept from the original plan: they cost nothing and back up the "warranty-safe" promise.
const passengerIncluded = [
  "OEM-spec oil filter",
  "Electronic service-light reset",
  "Free waterless wash, glass & tire shine",
  "Visual inspection checklist",
  "Digital service record",
];

export const tiers: Tier[] = [
  {
    id: "euro-4-cyl",
    name: "Euro 4-Cylinder",
    price: 145,
    quarts: 6,
    oil: "Up to 6 qt OEM-approved full-synthetic oil",
    fits: "BMW 330i, Audi A4, VW GTI, Mercedes C300",
    included: passengerIncluded,
    bookLabel: "Book 4-Cylinder",
  },
  {
    id: "euro-6-cyl",
    name: "Euro 6-Cyl / V6",
    price: 175,
    quarts: 8,
    oil: "Up to 8 qt OEM-approved full-synthetic oil",
    fits: "BMW X5 40i, BMW M340i, Audi SQ5, Porsche Macan S, Mercedes E450",
    included: passengerIncluded,
    featured: true,
    bookLabel: "Book 6-Cylinder",
  },
  {
    id: "euro-v8",
    name: "Euro V8",
    price: 205,
    quarts: 10,
    oil: "Up to 10 qt OEM-approved full-synthetic oil",
    fits: "BMW X5 M60i, Mercedes GLE 580, AMG C63, Audi RS 6, Porsche Cayenne S",
    included: passengerIncluded,
    bookLabel: "Book V8",
  },
  {
    id: "sprinter-diesel",
    name: "Sprinter Diesel PM",
    price: 235,
    quarts: 13,
    oil: "Up to 13 qt MB 229.51 / 229.52 synthetic diesel oil",
    fits: "Mercedes-Benz Sprinter 2500 / 3500",
    included: [
      "OEM-spec oil filter",
      "Electronic service-light reset",
      "Cab & windshield wipe-down",
      "Visual inspection checklist",
      "Digital service record",
    ],
    bookLabel: "Book Sprinter",
  },
];

export const extraOilPerQuart = 12;

export const addOns = [
  { name: "Engine & cabin air filters", price: "From $20", from: 20, note: "Installed on-site during your oil service" },
  { name: "Wiper blades", price: "From $20", from: 20, note: "OEM-fit blades for your model" },
];

export const discounts = {
  multiVehicle: 15, // per vehicle, 2+ oil services at the same location
  roadsideBundle: 25, // oil change + any roadside call
};

/** 12.6 -> "$12.60", 145 -> "$145", 1320 -> "$1,320" */
export function usd(amount: number): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  return `$${amount.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}
