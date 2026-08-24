import { impactPillars, certifications } from "@/lib/content";

export default function ImpactSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="eyebrow mb-5">Our Impact</div>
        <h2 className="font-display text-[clamp(30px,4vw,48px)] max-w-[640px]">
          Responsible, by design.
        </h2>

        <div className="grid md:grid-cols-3 gap-px mt-16" style={{ background: "var(--line)" }}>
          {impactPillars.map((p) => (
            <div key={p.key} className="p-8" style={{ background: "var(--bg)" }}>
              <h3 className="font-display text-[19px]">{p.title}</h3>
              <p className="mt-3 text-[13.5px]" style={{ color: "var(--fg-dim)" }}>{p.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="text-[11px] tracking-[0.14em] uppercase mb-4" style={{ color: "var(--fg-dim)" }}>
            Certifications referenced in company documentation — confirm active status per facility before publishing
          </div>
          <div className="flex flex-wrap gap-3">
            {certifications.map((c) => (
              <span
                key={c.name}
                className="text-[11px] tracking-[0.05em] px-4 py-2 border flex items-center gap-2"
                style={{ borderColor: "var(--line)", color: "var(--fg-dim)" }}
              >
                <span style={{ color: "var(--accent)" }}>●</span> {c.name}
              </span>
            ))}
          </div>
        </div>

        {compact && (
          <a href="/impact" className="inline-block mt-12 text-[12px] tracking-[0.1em] uppercase border-b pb-1" style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
            More on our impact →
          </a>
        )}
      </div>
    </section>
  );
}
