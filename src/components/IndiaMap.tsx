import { INDIA_STATES } from "@/content/india-map";
import { centers } from "@/content/centers";
import { MapPins } from "./MapPins";

/** State outlines render on the server; only the interactive pins ship as client JS. */
export function IndiaMap() {
  const activeStates = new Set(centers.map((c) => c.state));
  return (
    <MapPins>
      <g>
        {INDIA_STATES.map((s) => (
          <path
            key={s.id}
            d={s.path}
            className={activeStates.has(s.name) ? "fill-plum-400/45 stroke-white/40" : "fill-white/[0.07] stroke-white/20"}
            strokeWidth={0.7}
          >
            <title>{s.name}</title>
          </path>
        ))}
      </g>
    </MapPins>
  );
}
