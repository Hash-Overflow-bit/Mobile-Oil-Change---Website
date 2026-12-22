// Service area: towns, zones, ZIP codes and real map positions (town centres, approximate).
// TODO (owner to verify): ZIP lists.
//   Edgemont has no ZIP of its own (it uses Scarsdale's 10583); both are Core, so the ZIP check reports Scarsdale.
//   Greenburgh is a town with no ZIP of its own; its areas use Hartsdale/Elmsford/White Plains ZIPs.
//   Sleepy Hollow shares Tarrytown's 10591 and Rye Brook shares Port Chester's 10573, so they list no ZIP here.

export type Zone = "core" | "extended";

// Daily route waves: the ZIP decides the time of day, open every day, Mon–Sun (confirmed by the client).
export type ServiceWindow = "morning" | "midday" | "afternoon";
export const serviceWindows: Record<ServiceWindow, { label: string; time: string }> = {
  morning: { label: "Morning", time: "8:00 – 11:00 AM" },
  midday: { label: "Midday", time: "11:15 AM – 2:30 PM" },
  afternoon: { label: "Afternoon", time: "2:45 – 6:00 PM" },
};

// Client's corridors, plus our placement of the towns the client didn't list (agreed Dec 2026).
const townWindow: Record<string, ServiceWindow> = {
  // South & west, close to base
  Yonkers: "morning", "Hastings-on-Hudson": "morning", Bronxville: "morning", Eastchester: "morning",
  Tuckahoe: "morning", Scarsdale: "morning", Hartsdale: "morning", Edgemont: "morning",
  // River towns & central / north
  "White Plains": "midday", Greenburgh: "midday", Elmsford: "midday", Tarrytown: "midday",
  "Dobbs Ferry": "midday", Irvington: "midday", Ardsley: "midday", "Sleepy Hollow": "midday",
  Valhalla: "midday", Hawthorne: "midday", Thornwood: "midday", Pleasantville: "midday",
  // Sound shore & east, looping back to base
  "New Rochelle": "afternoon", Pelham: "afternoon", "Mount Vernon": "afternoon", Larchmont: "afternoon",
  Mamaroneck: "afternoon", Harrison: "afternoon", Rye: "afternoon", Purchase: "afternoon",
  "Rye Brook": "afternoon", "Port Chester": "afternoon",
  // Outer towns (15–20 mi), grouped with midday so the route stays on the north side of base
  "Briarcliff Manor": "midday", Ossining: "midday", Armonk: "midday", Chappaqua: "midday", Millwood: "midday",
  "Croton-on-Hudson": "midday",
};

// East Yonkers rides the afternoon loop back toward base.
const zipWindow: Record<string, ServiceWindow> = { "10704": "afternoon", "10710": "afternoon" };

export type Town = {
  name: string;
  zone: Zone;
  window: ServiceWindow;
  miles: number; // straight-line distance from the Yonkers base
  zips: string[];
  lat: number;
  lng: number;
};

// Oil changes (client's Dec 2026 price list): $0 travel within 15 miles, $25 for 15–20 miles
// (waived for 2+ vehicles at one address). No deposit for oil services.
export const travelFee = { core: 0, extended: 25 } as const;

// Map centre for the zone rings. Deliberately the city of Yonkers, not the dispatch street address.
export const base = { name: "Yonkers", lat: 40.9312, lng: -73.8988 };
export const zoneRadiusMiles = { core: 15, extended: 20 } as const;

// Straight-line ("as the crow flies") distance in miles. Driving distance is longer.
export function milesFromBase(lat: number, lng: number): number {
  const R = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat - base.lat);
  const dLng = toRad(lng - base.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(base.lat)) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// The zone is worked out from each town's distance, so the lists always match the map rings.
// `zone` pins a town the client named in the $0 zone even though its centre sits just past 10 mi.
const townList: (Omit<Town, "zone" | "miles" | "window"> & { zone?: Zone })[] = [
  { name: "Yonkers", zips: ["10701", "10703", "10704", "10705", "10710"], lat: 40.9312, lng: -73.8988 },
  { name: "White Plains", zone: "core", zips: ["10601", "10603", "10604", "10605", "10606", "10607"], lat: 41.034, lng: -73.7629 },
  { name: "New Rochelle", zips: ["10801", "10804", "10805"], lat: 40.9115, lng: -73.7824 },
  { name: "Mount Vernon", zips: ["10550", "10552", "10553"], lat: 40.9126, lng: -73.8371 },
  { name: "Scarsdale", zips: ["10583"], lat: 40.9887, lng: -73.7846 },
  { name: "Greenburgh", zips: [], lat: 41.033, lng: -73.815 },
  { name: "Hartsdale", zips: ["10530"], lat: 41.019, lng: -73.7985 },
  { name: "Elmsford", zips: ["10523"], lat: 41.0551, lng: -73.8204 },
  { name: "Tarrytown", zone: "core", zips: ["10591"], lat: 41.0762, lng: -73.8587 },
  { name: "Sleepy Hollow", zips: [], lat: 41.0857, lng: -73.8585 },
  { name: "Dobbs Ferry", zips: ["10522"], lat: 41.0145, lng: -73.8726 },
  { name: "Irvington", zips: ["10533"], lat: 41.0392, lng: -73.8682 },
  { name: "Bronxville", zips: ["10708"], lat: 40.9381, lng: -73.8321 },
  { name: "Eastchester", zips: ["10709"], lat: 40.9584, lng: -73.8132 },
  { name: "Tuckahoe", zips: ["10707"], lat: 40.9504, lng: -73.8273 },
  { name: "Pelham", zips: ["10803"], lat: 40.9098, lng: -73.8079 },
  { name: "Hastings-on-Hudson", zips: ["10706"], lat: 40.9945, lng: -73.879 },
  { name: "Ardsley", zips: ["10502"], lat: 41.0107, lng: -73.8438 },
  { name: "Edgemont", zips: [], lat: 40.9998, lng: -73.8127 },
  { name: "Larchmont", zips: ["10538"], lat: 40.9276, lng: -73.7518 },
  { name: "Mamaroneck", zips: ["10543"], lat: 40.9487, lng: -73.7326 },
  { name: "Harrison", zips: ["10528"], lat: 40.969, lng: -73.7126 },
  { name: "Valhalla", zips: ["10595"], lat: 41.0748, lng: -73.7746 },
  { name: "Rye", zips: ["10580"], lat: 40.9807, lng: -73.6837 },
  { name: "Purchase", zips: ["10577"], lat: 41.0409, lng: -73.7146 },
  { name: "Hawthorne", zips: ["10532"], lat: 41.1023, lng: -73.796 },
  { name: "Rye Brook", zips: [], lat: 41.0193, lng: -73.6835 },
  { name: "Port Chester", zips: ["10573"], lat: 41.0018, lng: -73.6657 },
  { name: "Thornwood", zips: ["10594"], lat: 41.1234, lng: -73.779 },
  { name: "Pleasantville", zips: ["10570"], lat: 41.1328, lng: -73.7924 },
  { name: "Briarcliff Manor", zips: ["10510"], lat: 41.1459, lng: -73.8237 },
  { name: "Ossining", zips: ["10562"], lat: 41.1626, lng: -73.8615 },
  { name: "Armonk", zips: ["10504"], lat: 41.1265, lng: -73.714 },
  { name: "Chappaqua", zips: ["10514"], lat: 41.1595, lng: -73.7648 },
  { name: "Millwood", zips: ["10546"], lat: 41.1959, lng: -73.7943 },
  { name: "Croton-on-Hudson", zips: ["10520"], lat: 41.2084, lng: -73.8912 },
];

export const towns: Town[] = townList
  .map((t) => {
    const miles = milesFromBase(t.lat, t.lng);
    const zone: Zone = t.zone ?? (miles <= zoneRadiusMiles.core ? "core" : "extended");
    return { ...t, miles, zone };
  })
  .filter((t) => t.miles <= zoneRadiusMiles.extended)
  .map((t) => {
    const window = townWindow[t.name];
    if (!window) throw new Error(`No service window set for ${t.name}`);
    return { ...t, window };
  })
  .sort((a, b) => a.miles - b.miles);

export type ZipResult =
  | { status: Zone; town: string; miles: number; window: ServiceWindow }
  | { status: "none" };

export function checkZip(zip: string): ZipResult {
  const town = towns.find((t) => t.zips.includes(zip));
  return town
    ? { status: town.zone, town: town.name, miles: town.miles, window: zipWindow[zip] ?? town.window }
    : { status: "none" };
}
