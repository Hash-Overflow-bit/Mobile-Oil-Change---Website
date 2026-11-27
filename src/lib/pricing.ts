// Service tiers and add-ons. Kept in one place so the homepage, /services and
// (later) the booking flow all show the same prices.
export type Tier = {
  id: string;
  name: string;
  price: number;
  oil: string;
  fits: string;
  featured?: boolean;
  bookLabel: string;
};

export const tiers: Tier[] = [
  {
    id: "euro-4-cyl",
    name: "Euro 4-Cylinder",
    price: 145,
    oil: "Up to 6 qt OEM-approved full-synthetic oil",
    fits: "BMW 330i, Audi A4, VW GTI, Mercedes C300",
    bookLabel: "Book 4-Cylinder",
  },
  {
    id: "euro-6-cyl",
    name: "Euro 6-Cyl / V6",
    price: 175,
    oil: "Up to 8 qt OEM-approved full-synthetic oil",
    fits: "BMW X5 40i, BMW M340i, Audi SQ5, Porsche Macan S, Mercedes E450",
    featured: true,
    bookLabel: "Book 6-Cylinder",
  },
  {
    id: "sprinter-diesel",
    name: "Sprinter Diesel",
    price: 235,
    oil: "Up to 13 qt MB 229.51 / 229.52 diesel oil",
    fits: "Mercedes Sprinter 2500 / 3500",
    bookLabel: "Book Sprinter",
  },
];

export const includedInEveryTier = [
  "OEM-spec oil filter",
  "Service-light reset",
  "Visual inspection checklist",
  "Digital service record",
];

export const extraOilPerQuart = 14;
