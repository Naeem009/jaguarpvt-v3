import { partners } from "@/lib/content";

export default function PartnersWall() {
  return (
    <section className="py-20 border-y hairline overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="text-[11px] tracking-[0.14em] uppercase text-center mb-10" style={{ color: "var(--fg-dim)" }}>
          Manufacturing experience with businesses associated with
        </div>
        <div className="flex flex-wrap justify-center gap-x-14 gap-y-6">
          {partners.map((p) => (
            <span
              key={p}
              className="font-display text-[20px] grayscale opacity-60 hover:opacity-100 transition-opacity"
              style={{ color: "var(--fg)" }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
