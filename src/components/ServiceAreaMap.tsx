"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type * as Leaflet from "leaflet";
import { base, towns, travelFee, zoneRadiusMiles, milesFromBase, type Town } from "@/lib/serviceArea";

const METERS_PER_MILE = 1609.344;
const COLORS = { core: "#123A7A", extended: "#4A90E2" } as const;

function popupHtml(t: Town) {
  const zone = t.zone === "core" ? "Core zone · $0 travel" : `Extended zone · +$${travelFee.extended} travel`;
  const miles = t.name === base.name ? "Our home base" : `≈ ${milesFromBase(t.lat, t.lng).toFixed(1)} mi from our Yonkers base`;
  return `<strong>${t.name}</strong><br/>${zone}<br/><span class="eml-popup-muted">${miles}</span>`;
}

type Props = { selected: string | null; onSelect: (name: string) => void };

// Real interactive map (Leaflet + OpenStreetMap tiles, toned to light grey in globals.css).
// The Leaflet code is only downloaded when this section is about to scroll into view,
// so it never slows down the top of the page.
export default function ServiceAreaMap({ selected, onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Leaflet.Map | null>(null);
  const leafletRef = useRef<typeof Leaflet | null>(null);
  const markersRef = useRef(new Map<string, Leaflet.Marker | Leaflet.CircleMarker>());
  const routeRef = useRef<Leaflet.Polyline | null>(null);
  const onSelectRef = useRef(onSelect);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Create the map once, when the container comes near the viewport.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    let cancelled = false;
    const markers = markersRef.current;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const L = (await import("leaflet")).default;
        if (cancelled || mapRef.current) return;
        leafletRef.current = L;

        const touch = window.matchMedia("(pointer: coarse)").matches;
        const map = L.map(node, {
          scrollWheelZoom: false, // never hijack page scrolling
          dragging: !touch, // on phones, one finger keeps scrolling the page
          zoomSnap: 0.25,
        });

        // Set the view first (a circle can't report its bounds until the map has one).
        // Fit to the towns we serve, so Westchester fills the map rather than NJ / NYC inside the rings.
        const townBounds = L.latLngBounds(towns.map((t) => [t.lat, t.lng] as [number, number]));
        map.fitBounds(townBounds, { paddingTopLeft: [40, 40], paddingBottomRight: [40, 48] });

        // OpenStreetMap's standard tiles: no API key. Fine for a small site's traffic; before heavy
        // traffic or ads, move to a hosted tile plan (e.g. Stadia Maps or MapTiler) — only this URL changes.
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          className: "eml-tiles",
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);

        L.circle([base.lat, base.lng], {
          radius: zoneRadiusMiles.extended * METERS_PER_MILE,
          color: COLORS.extended,
          weight: 2,
          dashArray: "6 8",
          fillColor: COLORS.extended,
          fillOpacity: 0.05,
          interactive: false,
        }).addTo(map);

        L.circle([base.lat, base.lng], {
          radius: zoneRadiusMiles.core * METERS_PER_MILE,
          color: "#1F5BC4",
          weight: 2,
          dashArray: "6 8",
          fillColor: "#2F6FD6",
          fillOpacity: 0.08,
          interactive: false,
        }).addTo(map);

        for (const t of towns) {
          let marker: Leaflet.Marker | Leaflet.CircleMarker;
          if (t.name === base.name) {
            marker = L.marker([t.lat, t.lng], {
              icon: L.divIcon({ className: "", html: '<span class="eml-base"><span></span></span>', iconSize: [22, 22] }),
              keyboard: true,
              title: "Yonkers (home base)",
            }).bindTooltip("Yonkers · base", { permanent: true, direction: "right", offset: [12, 0], className: "eml-base-label" });
          } else {
            marker = L.circleMarker([t.lat, t.lng], {
              radius: 7,
              color: "#ffffff",
              weight: 2,
              fillColor: COLORS[t.zone],
              fillOpacity: 1,
            }).bindTooltip(t.name, { direction: "top", offset: [0, -6] });
          }
          marker.bindPopup(popupHtml(t), { closeButton: false });
          marker.on("click", () => onSelectRef.current(t.name));
          marker.addTo(map);
          markers.set(t.name, marker);
        }

        mapRef.current = map;
        setReady(true);
      },
      { rootMargin: "400px" },
    );

    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      markers.clear();
    };
  }, []);

  // "Simulation": fly to the chosen town and draw an animated route line from the base.
  useEffect(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!ready || !map || !L) return;

    routeRef.current?.remove();
    routeRef.current = null;
    if (!selected) return;

    const town = towns.find((t) => t.name === selected);
    if (!town) return;

    if (town.name !== base.name) {
      routeRef.current = L.polyline(
        [
          [base.lat, base.lng],
          [town.lat, town.lng],
        ],
        { color: "#1F5BC4", weight: 3, dashArray: "2 9", lineCap: "round", className: "eml-route", interactive: false },
      ).addTo(map);
    }

    const marker = markersRef.current.get(town.name);
    map.flyTo([town.lat, town.lng], 12, { duration: 1.1 });
    map.once("moveend", () => marker?.openPopup());
  }, [selected, ready]);

  return (
    <div className="relative isolate z-0 overflow-hidden rounded-3xl border border-silver-300/60 bg-silver-100 shadow-lg shadow-navy-900/5">
      <div
        ref={containerRef}
        className="h-[380px] w-full sm:h-[480px] lg:h-[560px]"
        role="region"
        aria-label="Interactive map of our service area around Yonkers, Westchester County"
      />
      {!ready && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-muted">
          Loading map…
        </div>
      )}
      <div className="pointer-events-none absolute right-3 top-3 z-[500] hidden flex-col sm:flex gap-1.5 rounded-xl bg-white/95 px-3 py-2 text-xs font-semibold text-navy-900 shadow-md">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-navy-800" /> Core · {zoneRadiusMiles.core} mi · $0
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400" /> Extended · {zoneRadiusMiles.extended} mi · +${travelFee.extended}
        </span>
      </div>
    </div>
  );
}
