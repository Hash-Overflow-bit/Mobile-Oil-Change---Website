// Booking flow: rules, price estimate and the hand-off to scheduling.
// With `acuity` set, the last step embeds the Acuity calendar for the customer's window.
// Set `acuity` to null to fall back to "Book Now" (a pre-filled SMS) — no other code changes.
import { tiers, addOns, discounts, usd, type Tier } from "@/lib/pricing";
import { serviceWindows, travelFee, type ServiceWindow, type ZipResult } from "@/lib/serviceArea";
import { site } from "@/lib/site";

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

export function estimate(tier: Tier, cars: number, coverage: Coverage, extras: string[] = []): Estimate {
  const multi = cars >= 2;
  const lines: EstimateLine[] = [{ label: `${tier.name} × ${cars}`, amount: tier.price * cars }];

  if (multi) lines.push({ label: `Multi-car discount (${usd(discounts.multiVehicle)} × ${cars})`, amount: -discounts.multiVehicle * cars });

  // Add-ons are fitted per car; the price varies by model, so count the starting price.
  const picked = addOns.filter((a) => extras.includes(a.name));
  for (const a of picked) {
    lines.push({ label: `${a.name} (from ${usd(a.from)}${cars > 1 ? ` × ${cars}` : ""})`, amount: a.from * cars });
  }

  if (coverage.status === "extended") {
    lines.push(
      multi
        ? { label: "Travel", amount: 0, note: "waived for 2+ cars" }
        : { label: "Travel (Extended zone)", amount: travelFee.extended },
    );
  } else {
    lines.push({ label: "Travel", amount: 0, note: "included" });
  }

  const total = lines.reduce((sum, l) => sum + l.amount, 0);
  return { lines, total, isFrom: picked.length > 0 };
}

export function findTier(id: string | null | undefined): Tier | undefined {
  return tiers.find((t) => t.id === id);
}

export function windowText(w: ServiceWindow): string {
  return `${serviceWindows[w].label} (${serviceWindows[w].time})`;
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

export function smsBody({ zip, coverage, tier, cars, addOns: picked, total, isFrom }: Request): string {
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

export function acuityUrl(cfg: AcuityConfig, coverage: Coverage): string {
  const params = new URLSearchParams({
    owner: cfg.owner,
    calendarID: cfg.calendarID,
    appointmentType: cfg.appointmentTypes[coverage.window],
  });
  return `https://app.acuityscheduling.com/schedule.php?${params}`;
}
