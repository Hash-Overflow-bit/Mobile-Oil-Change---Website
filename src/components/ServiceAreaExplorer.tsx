"use client";

import { useState } from "react";
import { towns, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import BookButton from "@/components/BookButton";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import ZipChecker from "@/components/ZipChecker";

const core = towns.filter((t) => t.zone === "core");
const extended = towns.filter((t) => t.zone === "extended");

// Map + town tags + ZIP checker share one "selected town": picking any of them moves the map.
export default function ServiceAreaExplorer() {
  const [selected, setSelected] = useState<string | null>(null);

  const tagClass = (name: string, zone: "core" | "extended") => {
    const active = selected === name;
    if (zone === "core") {
      return active
        ? "bg-navy-900 text-white shadow-md shadow-navy-900/20"
        : "bg-white text-navy-900 shadow-sm shadow-navy-900/5 hover:bg-navy-900/5";
    }
    return active ? "bg-royal-500 text-white shadow-md shadow-royal-500/25" : "bg-sky-200/45 text-royal-600 hover:bg-sky-200/70";
  };

  return (
    <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
      <div>
        <ServiceAreaMap selected={selected} onSelect={setSelected} />
        <p className="mt-3 text-sm text-muted">Tap a town or check your ZIP to see it on the map.</p>
      </div>

      <div>
        <div className="flex items-center gap-2">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-navy-800" />
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-900">Core zone · up to {zoneRadiusMiles.core} mi · $0 travel</h3>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {core.map((t) => (
            <li key={t.name}>
              <button
                type="button"
                aria-pressed={selected === t.name}
                onClick={() => setSelected(t.name)}
                className={`min-h-10 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${tagClass(t.name, "core")}`}
              >
                {t.name}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center gap-2">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-sky-400" />
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-900">
            Extended zone · {zoneRadiusMiles.core}–{zoneRadiusMiles.extended} mi · +${travelFee.extended}
          </h3>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {extended.map((t) => (
            <li key={t.name}>
              <button
                type="button"
                aria-pressed={selected === t.name}
                onClick={() => setSelected(t.name)}
                className={`min-h-10 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${tagClass(t.name, "extended")}`}
              >
                {t.name}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <ZipChecker onResult={(r) => r.status !== "none" && setSelected(r.town)} />
        </div>

        <div className="mt-6">
          <BookButton />
        </div>
      </div>
    </div>
  );
}
