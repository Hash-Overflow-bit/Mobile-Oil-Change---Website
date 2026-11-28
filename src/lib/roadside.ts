// Emergency roadside assistance. Prices from the client's 2026 price sheet.
export type RoadsideService = {
  id: "jump" | "tire" | "fuel" | "lockout" | "battery";
  name: string;
  scope: string;
  price: string;
  tag: string;
};

export const roadsideServices: RoadsideService[] = [
  {
    id: "jump",
    name: "Jump-start & battery test",
    scope:
      "Heavy-duty jump pack start, plus a battery and alternator health check, including trunk and under-seat Euro batteries.",
    price: "$75",
    tag: "On-site start",
  },
  {
    id: "tire",
    name: "Flat tire change",
    scope: "Safe jack-up, Euro lug bolt and wheel-lock removal, spare fitted and torque-checked.",
    price: "$85",
    tag: "Spare mount",
  },
  {
    id: "fuel",
    name: "Emergency fuel delivery",
    scope: "Up to 2 gallons of 91/93 premium unleaded or ultra-low-sulfur diesel. Fuel included.",
    price: "$85",
    tag: "Up to 2 gal",
  },
  {
    id: "lockout",
    name: "Vehicle lockout",
    scope: "Non-destructive air-wedge and long-reach entry for cars and commercial vans. Proof of ownership required.",
    price: "$85",
    tag: "Non-destructive",
  },
  {
    id: "battery",
    name: "AGM battery replacement",
    scope: "Battery delivered and installed on-site, with OBD2 battery registration for BMW, Audi, VW and Mercedes.",
    price: "$85 + battery",
    tag: "Install + coding",
  },
];

export const roadside = {
  baseRadiusMiles: 10, // base price applies within this distance of Yonkers
  maxRadiusMiles: 15, // beyond this: call for a quote
  extendedFee: 20, // 10–15 miles
  afterHoursFee: 25, // after hours or Sunday
  deposit: 25, // by Zelle, to dispatch; credited to the total
};

export type RoadsideReach = { status: "base" | "extended"; fee: number } | { status: "quote" };

export function roadsideReach(miles: number): RoadsideReach {
  if (miles <= roadside.baseRadiusMiles) return { status: "base", fee: 0 };
  if (miles <= roadside.maxRadiusMiles) return { status: "extended", fee: roadside.extendedFee };
  return { status: "quote" };
}
