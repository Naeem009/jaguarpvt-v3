import { productCategories, productTypes } from "@/lib/content";

export default function ProductShowcase({ compact = false }: { compact?: boolean }) {
  const cats = compact ? productCategories.slice(0, 3) : productCategories;
  return (
    <section className="py-32" style={{ background: "var(--panel)" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <div className="eyebrow mb-5">Our Products</div>
            <h2 className="font-display text-[clamp(30px,4vw,48px)]">
              A digital showroom,<br />not a catalogue.
            </h2>
          </div>
          {compact && (
            <a href="/products" className="text-[12px] tracking-[0.1em] uppercase border-b pb-1" style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
              View all products →
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: "var(--line)" }}>
          {cats.map((c) => (
            <div key={c.key} className="aspect-[4/5] flex items-end p-6" style={{ background: "var(--bg)" }}>
              <div>
                <div className="text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--accent)" }}>
                  [PLACEHOLDER IMAGE]
                </div>
                <h3 className="font-display text-[24px] mt-2">{c.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {!compact && (
          <div className="mt-14 flex flex-wrap gap-3">
            {productTypes.map((t) => (
              <span
                key={t}
                className="text-[12px] tracking-[0.05em] px-4 py-2 border"
                style={{ borderColor: "var(--line)", color: "var(--fg-dim)" }}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
