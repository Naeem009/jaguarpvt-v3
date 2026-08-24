import { globalMarkets } from "@/lib/content";

// Simplified placeholder markers (not true geographic projection).
// Swap for a proper map component (e.g. react-simple-maps) when ready.
const markers = [
  { x: 46, y: 30 }, // Europe
  { x: 22, y: 34 }, // United States
  { x: 20, y: 24 }, // Canada
  { x: 84, y: 38 }, // Japan
  { x: 62, y: 46 }, // Pakistan (origin)
];

export default function GlobalReach() {
  return (
    <section className="py-32" style={{ background: "var(--panel)" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="eyebrow mb-5">Global Reach</div>
        <h2 className="font-display text-[clamp(30px,4vw,48px)] max-w-[640px]">
          Serving partners across 30+ countries.
        </h2>

        <div className="relative mt-16 aspect-[2/1]" style={{ border: "1px solid var(--line)" }}>
          <svg viewBox="0 0 100 50" className="absolute inset-0 w-full h-full">
            {markers.slice(0, -1).map((m, i) => (
              <line
                key={i}
                x1={markers[markers.length - 1].x}
                y1={markers[markers.length - 1].y}
                x2={m.x}
                y2={m.y}
                stroke="var(--accent)"
                strokeWidth="0.15"
                strokeDasharray="1.2 1"
                opacity="0.6"
              />
            ))}
            {markers.map((m, i) => (
              <circle
                key={i}
                cx={m.x}
                cy={m.y}
                r={i === markers.length - 1 ? 1.1 : 0.8}
                fill={i === markers.length - 1 ? "var(--accent)" : "var(--fg)"}
              />
            ))}
          </svg>
          <div className="absolute bottom-4 right-4 text-[10px] tracking-[0.1em] uppercase" style={{ color: "var(--fg-dim)" }}>
            [PLACEHOLDER MAP — approximate positions]
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mt-10">
          {globalMarkets.map((m) => (
            <div key={m.region}>
              <h4 className="font-display text-[17px]">{m.region}</h4>
              <p className="mt-2 text-[13px]" style={{ color: "var(--fg-dim)" }}>{m.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
