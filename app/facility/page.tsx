import { verticalIntegration } from "@/lib/content";

export const metadata = { title: "Facility — Jaguar (Pvt) Ltd" };

export default function FacilityPage() {
  return (
    <main className="pt-40 pb-32">
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="eyebrow mb-6">Our Facility</div>
        <h1 className="font-display text-[clamp(36px,6vw,72px)] leading-[0.98]">
          A state-of-the-art,
          <br />
          vertically integrated plant.
        </h1>
        <p className="mt-6 max-w-[560px] text-[15.5px]" style={{ color: "var(--fg-dim)" }}>
          Advanced technology and a skilled workforce, across every stage of production.
        </p>

        <div className="mt-20 space-y-0">
          {verticalIntegration.map((s, i) => (
            <div
              key={s.key}
              className="grid md:grid-cols-[80px_1fr_1fr] gap-6 items-center py-8 border-b hairline"
            >
              <div className="font-display text-[22px]" style={{ color: "var(--accent)" }}>
                0{i + 1}
              </div>
              <div>
                <h3 className="font-display text-[20px]">{s.title}</h3>
                <p className="mt-1 text-[13.5px]" style={{ color: "var(--fg-dim)" }}>{s.copy}</p>
              </div>
              <div
                className="aspect-[16/9] flex items-center justify-center text-[10px] tracking-[0.1em] uppercase"
                style={{ background: "var(--panel)", color: "var(--fg-dim)" }}
              >
                [PLACEHOLDER: {s.key} photography]
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
