// Content for the make pages and the Sprinter page (/services/<slug>).
// Prices always come from pricing.ts. Model lists follow the engine size, so they must match the tiers there.
// Oil approvals are examples of what each maker publishes; the exact one is confirmed by VIN before the visit.
// The roadside page has its own route (/services/roadside-assistance).

import { zoneRadiusMiles } from "@/lib/serviceArea";

export type CarService = {
  slug: string;
  /** Short name used in links and headings, e.g. "BMW". */
  name: string;
  title: string;
  metaDescription: string;
  h1: [string, string];
  lead: string;
  photo: "engineBay" | "pouring" | "technician" | "underbody";
  photoAlt: string;
  /** Which models fall in which price tier. */
  models: { tierId: string; models: string }[];
  modelsNote: string;
  specTitle: string;
  spec: string[];
  approvals: string[];
  tips: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  /** Optional cost section: worked totals (computed from pricing.ts) and what moves the price. */
  cost?: {
    title: string;
    intro: string;
    examples: { label: string; where: string; tierIds: string[]; extendedTravel?: boolean }[];
    factors: { title: string; body: string }[];
  };
};

export const carServices: CarService[] = [
  {
    slug: "bmw-oil-change",
    name: "BMW",
    title: "Mobile BMW Oil Change Cost, Westchester NY | From $185",
    metaDescription:
      "BMW oil change cost at your door in Westchester: $185 4-cylinder, $235 6-cylinder, $285 V8. BMW-approved oil, filter, labor and reset included.",
    h1: ["BMW oil changes,", "in your driveway."],
    lead: "Skip the dealer waiting room. We bring BMW-approved synthetic oil and the right filter to your home, office or fleet lot, and reset the service reminder before we leave.",
    photo: "engineBay",
    photoAlt: "Clean BMW six-cylinder engine bay with the hood open",
    models: [
      { tierId: "euro-4-cyl", models: "230i, 330i, 430i, 530i, X1 28i, X3 30i" },
      { tierId: "euro-6-cyl", models: "M340i, M440i, 540i, X3 M40i, X5 40i, X7 40i" },
      { tierId: "euro-v8", models: "M550i, X5 M60i, X7 M60i" },
    ],
    modelsNote: "The badge does not always match the engine, so we confirm yours by VIN. Full M cars and V12s are priced by quote.",
    specTitle: "The oil your BMW asks for",
    spec: [
      "BMW approves oils by name, under its Longlife ratings. Two bottles can both say 5W-30 and only one of them be approved for your engine.",
      "Older and newer BMWs use different ratings. We look yours up by VIN and bring that oil, not a one-size-fits-all bulk oil.",
    ],
    approvals: ["Longlife-01", "Longlife-17 FE+"],
    tips: [
      { title: "No dipstick?", body: "Many newer BMWs have none. The car measures its own oil level, so we check the reading on the screen after the fill." },
      { title: "When it is due", body: "BMW's service display counts down for you, usually up to 10,000 miles or 12 months. Short trips and city driving are a good reason to go sooner." },
      { title: "The reset", body: "The oil service reminder stays on until it is reset. That is part of the visit, not an extra." },
    ],
    cost: {
      title: "What a BMW oil change costs in total",
      intro: "Four common visits, with travel and discounts already worked out. Sales tax is added on top.",
      examples: [
        { label: "330i or X3 30i", where: `Within ${zoneRadiusMiles.core} miles of Yonkers`, tierIds: ["euro-4-cyl"] },
        { label: "X5 40i or M340i", where: `Within ${zoneRadiusMiles.core} miles of Yonkers`, tierIds: ["euro-6-cyl"] },
        { label: "X5 40i or M340i", where: `${zoneRadiusMiles.core} to ${zoneRadiusMiles.extended} miles from Yonkers`, tierIds: ["euro-6-cyl"], extendedTravel: true },
        { label: "330i and X5 40i together", where: "Same driveway, any town we cover", tierIds: ["euro-4-cyl", "euro-6-cyl"], extendedTravel: true },
      ],
      factors: [
        { title: "Engine size", body: "This is the biggest part. A 4-cylinder price covers up to 6 quarts, a 6-cylinder up to 8 and a V8 up to 10." },
        { title: "The oil approval", body: "Your BMW needs oil with the right Longlife rating. It costs more than ordinary synthetic, and it is already in our price." },
        { title: "Dealer or shop quotes", body: "Prices vary, and some dealers run specials below ours. Check that the quote covers your engine, all the oil it needs, the filter and the tax. Then count the drive and the wait." },
      ],
    },
    faqs: [
      { q: "How much is an oil change for a BMW X5?", a: "$235 for an X5 40i with the 6-cylinder engine and $285 for an X5 M60i with the V8. Oil, filter, labor and the service reset are included. Sales tax is extra, and so is travel beyond our free zone." },
      { q: "How much is an oil change for a BMW 3 Series?", a: "$185 for a 330i, which has a 4-cylinder engine, and $235 for an M340i, which has a 6-cylinder. A full M3 is priced by quote." },
      { q: "How often does a BMW need an oil change?", a: "Follow the service display in the car. It is usually up to 10,000 miles or 12 months, whichever comes first. Many owners go sooner if they mostly make short trips." },
      { q: "Will a mobile oil change affect my BMW warranty?", a: "No. Under the Magnuson-Moss Act you can have maintenance done outside the dealer. What matters is the correct oil and filter, and a record of the work. You get a digital service record after each visit." },
      { q: "Do you service BMW M cars?", a: "M Performance models such as the M340i are flat-rate. For full M cars, call us with your VIN and we will quote the oil and the amount it needs." },
      { q: "Can you replace a BMW battery too?", a: "Yes. We fit AGM batteries on-site and register the new battery to the car, which BMWs need. It is on our roadside price list." },
    ],
  },
  {
    slug: "mercedes-oil-change",
    name: "Mercedes-Benz",
    title: "Mobile Mercedes Oil Change Cost, Westchester | From $185",
    metaDescription:
      "Mercedes oil change cost at your door in Westchester: $185 4-cylinder, $235 6-cylinder, $285 V8, $320 Sprinter. MB-approved oil and filter included.",
    h1: ["Mercedes oil changes,", "at your door."],
    lead: "MB-approved full-synthetic oil, the correct filter and a service-light reset, done where your Mercedes is parked. You see the price before you book and pay after the job.",
    photo: "pouring",
    photoAlt: "Technician in black gloves pouring fresh synthetic oil into an engine",
    models: [
      { tierId: "euro-4-cyl", models: "C300, CLA 250, GLA 250, GLB 250, GLC 300" },
      { tierId: "euro-6-cyl", models: "E450, CLS 450, GLE 450, GLS 450" },
      { tierId: "euro-v8", models: "GLE 580, GLS 580, S 580, AMG C63 (V8)" },
    ],
    modelsNote: "The same model name can hide a different engine from one year to the next, so we confirm yours by VIN.",
    specTitle: "The oil your Mercedes asks for",
    spec: [
      "Mercedes-Benz lists approved oils by sheet number, and the number is printed on the bottle. Your owner's manual tells you which sheet applies.",
      "Newer engines often call for a thinner oil than older ones. We match the sheet number to your VIN before we come.",
    ],
    approvals: ["MB 229.5", "MB 229.71"],
    tips: [
      { title: "Service A and Service B", body: "Both include an oil and filter change. Service B adds more items, such as brake fluid. Our visit covers the oil, filter, reset and a visual inspection, not the full Service B list." },
      { title: "When it is due", body: "Most Mercedes cars ask for service about every 10,000 miles or once a year, whichever comes first. The dash shows the countdown." },
      { title: "Two cars at home?", body: "Book them together. Each one is $15 off and there is no travel fee." },
    ],
    cost: {
      title: "What a Mercedes oil change costs in total",
      intro: "Common visits, with travel and discounts already worked out. Sales tax is added on top.",
      examples: [
        { label: "C300 or GLC 300", where: `Within ${zoneRadiusMiles.core} miles of Yonkers`, tierIds: ["euro-4-cyl"] },
        { label: "GLE 450 or E450", where: `Within ${zoneRadiusMiles.core} miles of Yonkers`, tierIds: ["euro-6-cyl"] },
        { label: "GLE 450 or E450", where: `${zoneRadiusMiles.core} to ${zoneRadiusMiles.extended} miles from Yonkers`, tierIds: ["euro-6-cyl"], extendedTravel: true },
        { label: "C300 and GLE 450 together", where: "Same driveway, any town we cover", tierIds: ["euro-4-cyl", "euro-6-cyl"], extendedTravel: true },
        { label: "Sprinter diesel van", where: `Within ${zoneRadiusMiles.core} miles of Yonkers`, tierIds: ["sprinter-diesel"] },
      ],
      factors: [
        { title: "Engine size", body: "This is the biggest part. A 4-cylinder price covers up to 6 quarts, a 6-cylinder up to 8 and a V8 up to 10. A Sprinter diesel takes up to 13." },
        { title: "The MB sheet number", body: "Your engine needs oil approved under the right Mercedes sheet. It costs more than ordinary synthetic, and it is already in our price." },
        { title: "Oil change or full service", body: "A dealer quote for Service A or B can include more than oil, so it is not a like-for-like price. Ask what is on the list, and whether tax is in it." },
      ],
    },
    faqs: [
      { q: "Can you get a Mercedes oil change anywhere?", a: "You do not have to go to a Mercedes dealer. Any shop or mobile service can do it if they use oil with the right MB approval and the correct filter. Keep the record of the work in case you ever need it for the warranty." },
      { q: "How much is an oil change for a Mercedes C300?", a: "$185 for a C300 with the 4-cylinder engine. Oil, filter, labor and the service reset are included. Sales tax is extra, and so is travel beyond our free zone." },
      { q: "How much is an oil change for a Mercedes GLE?", a: "$235 for a GLE 450 with the 6-cylinder engine and $285 for a GLE 580 with the V8. We confirm the engine by VIN before we come." },
      { q: "Is this the same as Mercedes Service A?", a: "It covers the main part: oil, filter, reset and a visual inspection. The exact Service A checklist depends on your model and year, so check your manual if you need every item on it." },
      { q: "Do you work on AMG models?", a: "Yes for V8 models such as the AMG C63 at our V8 price. For other AMG engines, call with your VIN and we will confirm the price first." },
      { q: "Do you service Mercedes Sprinter vans?", a: "Yes. Sprinter diesels have their own flat price because they take more oil and a different approval. See our Sprinter page." },
    ],
  },
  {
    slug: "audi-oil-change",
    name: "Audi",
    title: "Mobile Audi Oil Change in Westchester, NY | From $185",
    metaDescription:
      "Audi oil change at your home or office in Westchester. VW/Audi-approved full-synthetic oil, OEM-spec filter, reset and free wash. From $185.",
    h1: ["Audi oil changes,", "where you park."],
    lead: "From an A4 to an RS 6, we bring oil that carries the right VW and Audi approval, fit an OEM-spec filter and reset the service reminder in your driveway or office lot.",
    photo: "technician",
    photoAlt: "Technician leaning into an engine bay with a work light",
    models: [
      { tierId: "euro-4-cyl", models: "A3, A4, A5, Q3, Q5 45" },
      { tierId: "euro-6-cyl", models: "S4, S5, SQ5, A6 55, Q7 55, Q8 55" },
      { tierId: "euro-v8", models: "RS 6, RS 7, S8, SQ7, SQ8" },
    ],
    modelsNote: "S and RS badges cover several engines over the years, so we confirm yours by VIN. The R8 V10 is priced by quote.",
    specTitle: "The oil your Audi asks for",
    spec: [
      "Audi uses the Volkswagen approval system. The number to look for is a VW standard, such as VW 502 00 or VW 508 00, not just the thickness.",
      "These are not all interchangeable. VW 508 00 is a thin 0W-20 made for newer engines, and it is the wrong choice for many older ones.",
    ],
    approvals: ["VW 502 00", "VW 504 00", "VW 508 00"],
    tips: [
      { title: "Watch the level", body: "Turbo Audis can use some oil between services. Check the level in the car's menu or on the dipstick once a month." },
      { title: "When it is due", body: "Most Audis ask for an oil service every 10,000 miles or 12 months. The car shows a reminder as you get close." },
      { title: "Two kinds of reminder", body: "Audi separates the oil change from the inspection. Our visit covers the oil change and its reminder. The inspection is a separate service." },
    ],
    faqs: [
      { q: "Which oil does my Audi need?", a: "It depends on the engine and year. We check your VIN and bring oil with the VW approval listed for your car." },
      { q: "Do you service Audi S and RS models?", a: "Yes. V6 models such as the S4 and SQ5 are at the 6-cylinder price, and V8 models such as the RS 6 are at the V8 price." },
      { q: "Do you service electric Audis?", a: "E-tron and other fully electric models have no engine oil, so there is no oil change to do." },
    ],
  },
  {
    slug: "volkswagen-oil-change",
    name: "Volkswagen",
    title: "Mobile VW Oil Change in Westchester, NY | From $185",
    metaDescription:
      "Volkswagen oil change at your home or office in Westchester. VW-approved full-synthetic oil, OEM-spec filter, reset and free wash. From $185.",
    h1: ["Volkswagen oil changes,", "on your schedule."],
    lead: "GTI, Jetta, Tiguan or Atlas: most VWs are a straightforward flat-rate visit. We bring VW-approved synthetic oil and the filter, and you get on with your day.",
    photo: "underbody",
    photoAlt: "Technician inspecting the underside of a car",
    models: [
      { tierId: "euro-4-cyl", models: "Golf, GTI, Golf R, Jetta, Passat, Taos, Tiguan, Atlas 2.0T" },
      { tierId: "euro-6-cyl", models: "Atlas V6, Touareg V6" },
    ],
    modelsNote: "The Atlas has come with a 4-cylinder or a V6. If you are not sure which you have, send us the VIN.",
    specTitle: "The oil your Volkswagen asks for",
    spec: [
      "Volkswagen writes its own oil standards. A bottle that only says \"full synthetic\" is not enough: it should list the VW number from your owner's manual.",
      "Many recent VWs moved to VW 508 00, a thin 0W-20. Earlier turbo cars often use VW 502 00 or 504 00. We bring the one that matches your VIN.",
    ],
    approvals: ["VW 502 00", "VW 504 00", "VW 508 00"],
    tips: [
      { title: "When it is due", body: "VW generally asks for an oil change every 10,000 miles or once a year, whichever comes first." },
      { title: "Quick-lube shops", body: "Bulk oil may not carry a VW approval. It is worth asking before you agree to it, wherever you go." },
      { title: "Family fleet", body: "Two or more cars at one address are $15 off each, with no travel fee. They do not have to be the same make." },
    ],
    faqs: [
      { q: "How much is a VW oil change?", a: "Most VWs have a 4-cylinder engine and cost $185, with oil, filter, reset, wash and labor included. V6 models are $235." },
      { q: "Can you service a GTI or Golf R?", a: "Yes. Both are at the 4-cylinder price, with oil that carries the approval for your model year." },
      { q: "Do you service the ID.4?", a: "The ID.4 is fully electric and has no engine oil, so it does not need an oil change." },
    ],
  },
  {
    slug: "porsche-oil-change",
    name: "Porsche",
    title: "Mobile Porsche Oil Change in Westchester | From $185",
    metaDescription:
      "Porsche oil change at your home or office in Westchester, NY. Porsche-approved synthetic oil, OEM-spec filter, reset and free wash. From $185.",
    h1: ["Porsche oil changes,", "without the trip."],
    lead: "Macan, Cayenne, Panamera or 718, serviced at home with Porsche-approved oil. We use the same parts standard as the dealer, and your car never leaves the property.",
    photo: "underbody",
    photoAlt: "Technician inspecting the underside of a car",
    models: [
      { tierId: "euro-4-cyl", models: "Macan, 718 Boxster, 718 Cayman" },
      { tierId: "euro-6-cyl", models: "Macan S, Cayenne V6, Panamera V6" },
      { tierId: "euro-v8", models: "Cayenne V8, Panamera V8" },
    ],
    modelsNote: "Call us first for a 911 or a GT model. They hold more oil and need different access, so we confirm by VIN and quote before booking.",
    specTitle: "The oil your Porsche asks for",
    spec: [
      "Porsche approves oils under its own codes. A40 is the one most sports-car owners know, but several Macan and Cayenne engines call for a different code.",
      "The manual for your year has the final word. We check it against your VIN before we order the oil.",
    ],
    approvals: ["Porsche A40", "Porsche C30", "Porsche C20"],
    tips: [
      { title: "Once a year, even with low miles", body: "Porsche generally asks for an oil service every 10,000 miles or 12 months. A weekend car usually reaches the date first." },
      { title: "Low cars", body: "A flat, firm surface matters more for a 718 than for an SUV. Tell us about slopes or gravel when you book." },
      { title: "Keep the record", body: "A complete service history helps when you sell. You get a digital record with the oil used, date and mileage." },
    ],
    faqs: [
      { q: "Do you service the Porsche 911?", a: "Call us first with your VIN. The 911 uses more oil and needs different access than our flat-rate cars, so we confirm we can do it and give you a price before you book." },
      { q: "Does the service go on record?", a: "Yes. You get a digital service record with the date, mileage, oil and filter. Keep it with your Porsche paperwork." },
      { q: "Do you service the Taycan?", a: "The Taycan is fully electric and has no engine oil, so it does not need an oil change." },
    ],
  },
  {
    slug: "sprinter-oil-change",
    name: "Mercedes Sprinter",
    title: "Mobile Sprinter Van Oil Change in Westchester | $320",
    metaDescription:
      "Mercedes Sprinter diesel oil change at your yard, shop or driveway in Westchester, NY. Up to 13 qt MB-approved oil, filter and reset. Flat $320.",
    h1: ["Sprinter oil changes,", "at your yard."],
    lead: "Every hour a van sits at a shop is an hour it is not earning. We service Sprinter 2500 and 3500 diesels where they are parked, one van or several in one visit.",
    photo: "technician",
    photoAlt: "Technician leaning into an engine bay with a work light",
    models: [{ tierId: "sprinter-diesel", models: "Sprinter 2500 and 3500 diesel: cargo, crew and passenger vans" }],
    modelsNote: "Camper conversions are fine if we can reach the engine and the underside. Send a photo if you are not sure.",
    specTitle: "The oil a Sprinter diesel asks for",
    spec: [
      "Sprinter diesels have a particulate filter in the exhaust. They need a low-ash oil with the right Mercedes approval, because the wrong oil can clog that filter over time.",
      "They also take about twice as much oil as a small car. The flat price covers up to 13 quarts, so there is no surprise at the end.",
    ],
    approvals: ["MB 229.51", "MB 229.52"],
    tips: [
      { title: "Two or more vans", body: "Each vehicle is $15 off when you book two or more at one address, and the travel fee is waived." },
      { title: "Seven or more", body: "You can book up to six vehicles online. For a bigger fleet, call us and we will quote it." },
      { title: "When it is due", body: "Follow the van's service display. Heavy loads, long idling and stop-and-go routes are good reasons to go sooner." },
    ],
    faqs: [
      { q: "How much is a Sprinter oil change?", a: "$320 flat for a Sprinter 2500 or 3500 diesel. That includes up to 13 quarts of approved oil, the filter, a service-light reset, a cab and windshield wipe-down and a visual inspection. Sales tax is extra." },
      { q: "Can you come to our lot while the vans are parked?", a: "Yes, 8 AM to 6 PM, Monday to Sunday. Your ZIP sets the part of the day, and you pick the time when you book." },
      { q: "Do you keep records for each van?", a: "Yes. You get a digital service record for each vehicle, with the date, mileage, oil and filter." },
    ],
  },
];

export function servicePath(slug: string): string {
  return `/services/${slug}`;
}

export const roadsidePath = "/services/roadside-assistance";
