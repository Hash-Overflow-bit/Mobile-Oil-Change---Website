// Service area: towns, zones, ZIP codes and real map positions (town centres, approximate).
// TODO (owner to verify): ZIP lists.
//   Edgemont has no ZIP of its own (it uses Scarsdale's 10583); both are Core, so the ZIP check reports Scarsdale.
//   Greenburgh is a town with no ZIP of its own; its areas use Hartsdale/Elmsford/White Plains ZIPs.

export type Zone = "core" | "extended";

export type Town = {
  name: string;
  zone: Zone;
  zips: string[];
  lat: number;
  lng: number;
};

export const travelFee = { core: 0, extended: 25 } as const;

// Map centre for the zone rings. Deliberately the city of Yonkers, not the dispatch street address.
export const base = { name: "Yonkers", lat: 40.9312, lng: -73.8988 };
export const zoneRadiusMiles = { core: 10, extended: 15 } as const;

export const towns: Town[] = [
  // Core zone: 0–10 miles, $0 travel
  { name: "Yonkers", zone: "core", zips: ["10701", "10703", "10704", "10705", "10710"], lat: 40.9312, lng: -73.8988 },
  { name: "White Plains", zone: "core", zips: ["10601", "10603", "10604", "10605", "10606", "10607"], lat: 41.034, lng: -73.7629 },
  { name: "New Rochelle", zone: "core", zips: ["10801", "10804", "10805"], lat: 40.9115, lng: -73.7824 },
  { name: "Mount Vernon", zone: "core", zips: ["10550", "10552", "10553"], lat: 40.9126, lng: -73.8371 },
  { name: "Scarsdale", zone: "core", zips: ["10583"], lat: 40.9887, lng: -73.7846 },
  { name: "Greenburgh", zone: "core", zips: [], lat: 41.033, lng: -73.815 },
  { name: "Hartsdale", zone: "core", zips: ["10530"], lat: 41.019, lng: -73.7985 },
  { name: "Elmsford", zone: "core", zips: ["10523"], lat: 41.0551, lng: -73.8204 },
  { name: "Tarrytown", zone: "core", zips: ["10591"], lat: 41.0762, lng: -73.8587 },
  { name: "Dobbs Ferry", zone: "core", zips: ["10522"], lat: 41.0145, lng: -73.8726 },
  { name: "Irvington", zone: "core", zips: ["10533"], lat: 41.0392, lng: -73.8682 },
  { name: "Bronxville", zone: "core", zips: ["10708"], lat: 40.9381, lng: -73.8321 },
  { name: "Eastchester", zone: "core", zips: ["10709"], lat: 40.9584, lng: -73.8132 },
  { name: "Tuckahoe", zone: "core", zips: ["10707"], lat: 40.9504, lng: -73.8273 },
  { name: "Pelham", zone: "core", zips: ["10803"], lat: 40.9098, lng: -73.8079 },
  { name: "Hastings-on-Hudson", zone: "core", zips: ["10706"], lat: 40.9945, lng: -73.879 },
  { name: "Ardsley", zone: "core", zips: ["10502"], lat: 41.0107, lng: -73.8438 },
  { name: "Edgemont", zone: "core", zips: [], lat: 40.9998, lng: -73.8127 },

  // Extended zone: 10–15 miles, +$25 travel (waived for 2+ vehicles at one address)
  { name: "Mamaroneck", zone: "extended", zips: ["10543"], lat: 40.9487, lng: -73.7326 },
  { name: "Larchmont", zone: "extended", zips: ["10538"], lat: 40.9276, lng: -73.7518 },
  { name: "Rye", zone: "extended", zips: ["10580"], lat: 40.9807, lng: -73.6837 },
  { name: "Port Chester", zone: "extended", zips: ["10573"], lat: 41.0018, lng: -73.6657 },
  { name: "Ossining", zone: "extended", zips: ["10562"], lat: 41.1626, lng: -73.8615 },
  { name: "Pleasantville", zone: "extended", zips: ["10570"], lat: 41.1328, lng: -73.7924 },
];

export type ZipResult = { status: "core" | "extended"; town: string } | { status: "none" };

export function checkZip(zip: string): ZipResult {
  const town = towns.find((t) => t.zips.includes(zip));
  return town ? { status: town.zone, town: town.name } : { status: "none" };
}

// Straight-line ("as the crow flies") distance in miles. Driving distance is longer.
export function milesFromBase(lat: number, lng: number): number {
  const R = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat - base.lat);
  const dLng = toRad(lng - base.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(base.lat)) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
