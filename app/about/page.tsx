export const metadata = { title: "About Us — Jaguar (Pvt) Ltd" };

export default function AboutPage() {
  return (
    <main className="pt-40 pb-32">
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="eyebrow mb-6">About Us</div>
        <h1 className="font-display text-[clamp(36px,6vw,72px)] leading-[0.98]">
          Three generations.
          <br />
          One vision.
        </h1>

        <div
          className="mt-16 aspect-[16/8] flex items-center justify-center text-[11px] tracking-[0.1em] uppercase"
          style={{ background: "var(--panel)", color: "var(--fg-dim)", border: "1px solid var(--line)" }}
        >
          [PLACEHOLDER: editorial photography — facility exterior / leadership]
        </div>

        <div className="grid md:grid-cols-2 gap-16 mt-20 text-[15.5px] leading-[1.8]" style={{ color: "var(--fg-dim)" }}>
          <div>
            <h2 className="font-display text-[24px] mb-4" style={{ color: "var(--fg)" }}>
              Built on experience, driven by innovation.
            </h2>
            <p>
              Jaguar is a third-generation family business and a leader in the apparel
              industry, established in 1984. We combine state-of-the-art technology
              with skilled craftsmanship to deliver world-class products to global
              brands — vertically integrated from yarn to finished garment.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[24px] mb-4" style={{ color: "var(--fg)" }}>
              Strategy, mission, policy.
            </h2>
            <p>
              Our strategy centres on sustainable growth and operational excellence.
              Our mission is to deliver superior-quality apparel that empowers the
              brands we serve. Our policy is an unwavering commitment to ethics,
              compliance, and continuous improvement.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
