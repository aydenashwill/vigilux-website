// components/ThermalPalettes.jsx
// Real captures from the Phoenix handheld, one per color palette, all of the same scene.
import { useState } from "react";

const PALETTES = [
  ["white-hot", "White Hot"],
  ["black-hot", "Black Hot"],
  ["ironbow", "Ironbow"],
  ["ember", "Ember"],
  ["nvg", "NVG"],
  ["hot-spot", "Hot Spot"],
];

export default function ThermalPalettes() {
  const [active, setActive] = useState("white-hot");

  return (
    <div>
      <div className="relative overflow-hidden border border-white/10 bg-black">
        {PALETTES.map(([id, name]) => (
          <img
            key={id}
            src={`/images/phoenix/thermal/${id}.jpg`}
            alt={`Phoenix handheld capture in the ${name} palette: a person standing in a driveway beside a house at night, with trees behind`}
            className={
              id === active
                ? "block w-full h-auto"
                : "absolute inset-0 h-full w-full opacity-0 pointer-events-none"
            }
            aria-hidden={id === active ? undefined : true}
            width={1440}
            height={1080}
            loading={id === "white-hot" ? "eager" : "lazy"}
          />
        ))}
      </div>

      <div
        className="mt-4 flex flex-wrap gap-2"
        role="group"
        aria-label="Color palette"
      >
        {PALETTES.map(([id, name]) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            aria-pressed={id === active}
            className={
              "border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors " +
              (id === active
                ? "border-brand bg-brand text-black"
                : "border-white/25 text-white/80 hover:border-white/60 hover:text-white")
            }
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
