// Booking flow: rules, price estimate and the hand-off to scheduling.
// With `acuity` set, the last step embeds the Acuity calendar for the customer's window.
// Set `acuity` to null to fall back to "Book Now" (a pre-filled SMS) — no other code changes.
import { tiers, addOns, discounts, usd, type Tier } from "@/lib/pricing";
import { serviceWindows, travelFee, type ServiceWindow, type ZipResult } from "@/lib/serviceArea";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/bookingCopy";

type AcuityConfig = {
  owner: string;
  calendarID: string;
  // One appointment type per route window; each has its own hours in Acuity (Starter plan: one calendar,
  // 1 booking per slot, so the technician can't be double-booked across windows).
  appointmentTypes: Record<ServiceWindow, string>;
};

export const acuity: AcuityConfig | null = {
  owner: "40807569",
  calendarID: "14752969",
  appointmentTypes: {
    morning: "101074881",
    midday: "101074890",
    afternoon: "101074909",
  },
};

export const bookingRules = {
  days: "Mon–Sun",
  sameDayNoticeHours: 2,
  nextDayCutoff: "6 PM the evening before",
  maxCarsOnline: 6,
};

export type Coverage = Extract<ZipResult, { status: "core" | "extended" }>;

export type EstimateLine = { label: string; amount: number; note?: string };

export type Estimate = {
  lines: EstimateLine[];
  total: number;
  isFrom: boolean; // add-ons are "from" prices, so the total is a starting price
};

const esTierNames: Record<string, string> = {
  "euro-4-cyl": "Euro 4 cilindros",
  "euro-6-cyl": "Euro 6 cilindros / V6",
  "euro-v8": "Euro V8",
  "sprinter-diesel": "Sprinter diésel",
};
const esAddOnNames: Record<string, string> = {
  "Engine & cabin air filters": "Filtros de aire del motor y de la cabina",
  "Wiper blades": "Plumillas limpiaparabrisas",
};

export function estimate(tier: Tier, cars: number, coverage: Coverage, extras: string[] = [], lang: Lang = "en"): Estimate {
  const es = lang === "es";
  const multi = cars >= 2;
  const lines: EstimateLine[] = [{ label: `${es ? esTierNames[tier.id] ?? tier.name : tier.name} × ${cars}`, amount: tier.price * cars }];

  if (multi)
    lines.push({
      label: `${es ? "Descuento por varios autos" : "Multi-car discount"} (${usd(discounts.multiVehicle)} × ${cars})`,
      amount: -discounts.multiVehicle * cars,
    });

  // Add-ons are fitted per car; the price varies by model, so count the starting price.
  const picked = addOns.filter((a) => extras.includes(a.name));
  for (const a of picked) {
    lines.push({
      label: `${es ? esAddOnNames[a.name] ?? a.name : a.name} (${es ? "desde" : "from"} ${usd(a.from)}${cars > 1 ? ` × ${cars}` : ""})`,
      amount: a.from * cars,
    });
  }

  if (coverage.status === "extended") {
    lines.push(
      multi
        ? { label: es ? "Traslado" : "Travel", amount: 0, note: es ? "sin cargo con 2+ autos" : "waived for 2+ cars" }
        : { label: es ? "Traslado (zona extendida)" : "Travel (Extended zone)", amount: travelFee.extended },
    );
  } else {
    lines.push({ label: es ? "Traslado" : "Travel", amount: 0, note: es ? "incluido" : "included" });
  }

  const total = lines.reduce((sum, l) => sum + l.amount, 0);
  return { lines, total, isFrom: picked.length > 0 };
}

export function findTier(id: string | null | undefined): Tier | undefined {
  return tiers.find((t) => t.id === id);
}

const esWindowLabel: Record<ServiceWindow, string> = { morning: "Mañana", midday: "Mediodía", afternoon: "Tarde" };

export function windowText(w: ServiceWindow, lang: Lang = "en"): string {
  const label = lang === "es" ? esWindowLabel[w] : serviceWindows[w].label;
  return `${label} (${serviceWindows[w].time})`;
}

type Request = {
  zip: string;
  coverage: Coverage;
  tier: Tier;
  cars: number;
  addOns: string[];
  total: number;
  isFrom: boolean;
};

export function smsBody({ zip, coverage, tier, cars, addOns: picked, total, isFrom }: Request, lang: Lang = "en"): string {
  if (lang === "es") {
    return [
      "¡Hola! Quisiera reservar un cambio de aceite.",
      `Código postal: ${zip} (${coverage.town}) · ${windowText(coverage.window, "es")}`,
      `Auto: ${esTierNames[tier.id] ?? tier.name}${cars > 1 ? ` × ${cars}` : ""}`,
      picked.length ? `Adicionales: ${picked.map((p) => esAddOnNames[p] ?? p).join(", ")}` : null,
      `Estimado: ${isFrom ? "desde " : ""}${usd(total)}`,
      "Día y hora preferidos: ",
      "Año / marca / modelo (o VIN): ",
    ]
      .filter(Boolean)
      .join("\n");
  }
  return [
    "Hi! I'd like to book an oil change.",
    `ZIP: ${zip} (${coverage.town}) · ${windowText(coverage.window)}`,
    `Car: ${tier.name}${cars > 1 ? ` × ${cars}` : ""}`,
    picked.length ? `Add-ons: ${picked.join(", ")}` : null,
    `Estimate: ${isFrom ? "from " : ""}${usd(total)}`,
    "Preferred day & time: ",
    "Year / make / model (or VIN): ",
  ]
    .filter(Boolean)
    .join("\n");
}

// wa.me opens a WhatsApp chat with the message typed in (app on phones, WhatsApp Web on desktop).
export function whatsappHref(text: string): string {
  return `${site.whatsappHref}?text=${encodeURIComponent(text)}`;
}

// "sms:NUMBER?&body=" opens a pre-filled text on both iPhone and Android.
export function smsHref(body: string): string {
  return `${site.phoneHref.replace("tel:", "sms:")}?&body=${encodeURIComponent(body)}`;
}

// Acuity intake form field IDs for the "Vehicle & Service Details" form (id=3440426).
const FIELD = {
  address: "19521934",
  vehicle: "19521935",
  engineType: "19521937",
  numVehicles: "19521940",
  addOns: "19521950",
  notes: "19521953",
};

// Map website tier IDs to the exact option text in the Acuity engine-type dropdown.
const TIER_TO_ACUITY: Record<string, string> = {
  "euro-4-cyl": "European 4-cylinder ($185)",
  "euro-6-cyl": "European 6-cylinder / V6 ($235)",
  "euro-v8": "European V8 ($285)",
  "sprinter-diesel": "Sprinter diesel PM ($320)",
};

export type AcuityFill = {
  zip: string;
  coverage: Coverage;
  tier: Tier;
  cars: number;
  extras: string[];
  total: number;
  isFrom: boolean;
};

export function acuityUrl(cfg: AcuityConfig, coverage: Coverage, fill?: AcuityFill): string {
  const params = new URLSearchParams({
    owner: cfg.owner,
    calendarID: cfg.calendarID,
    appointmentType: cfg.appointmentTypes[coverage.window],
  });

  if (fill) {
    // Pre-fill service address with town + ZIP as a starting point (customer adds street).
    params.set(`field:${FIELD.address}`, `${fill.coverage.town}, NY ${fill.zip}`);

    // Pre-fill engine type dropdown with the Acuity option that matches the chosen tier.
    const acuityEngine = TIER_TO_ACUITY[fill.tier.id];
    if (acuityEngine) params.set(`field:${FIELD.engineType}`, acuityEngine);

    // Pre-fill number of vehicles.
    params.set(`field:${FIELD.numVehicles}`, String(fill.cars));

    // Pre-fill parking/notes with a booking summary Jose can read at a glance.
    const zone =
      fill.coverage.status === "extended"
        ? fill.cars >= 2
          ? "Extended zone (travel waived, 2+ cars)"
          : `Extended zone (+${usd(travelFee.extended)} travel)`
        : "Core zone (free travel)";
    const addOnLine = fill.extras.length ? ` · Add-ons: ${fill.extras.join(", ").replace(/&/g, "and")}` : "";
    const est = `${fill.isFrom ? "from " : ""}${usd(fill.total)}`;
    params.set(
      `field:${FIELD.notes}`,
      `[Booking summary] ZIP: ${fill.zip} · ${fill.coverage.town} · ${zone} · ${windowText(fill.coverage.window)} · ${fill.tier.name}${fill.cars > 1 ? ` ×${fill.cars}` : ""}${addOnLine} · Est. ${est}`,
    );
  }

  return `https://app.acuityscheduling.com/schedule.php?${params}`;
}
