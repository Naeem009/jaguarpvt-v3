import ManufacturingJourney from "@/components/scrollytelling/ManufacturingJourney";
import AtAGlance from "@/components/AtAGlance";
import VerticalIntegration from "@/components/VerticalIntegration";
import ProductShowcase from "@/components/ProductShowcase";
import ImpactSection from "@/components/ImpactSection";
import GlobalReach from "@/components/GlobalReach";
import PartnersWall from "@/components/PartnersWall";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <main>
      <ManufacturingJourney />
      <AtAGlance />

      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="eyebrow mb-5">About Us</div>
            <h2 className="font-display text-[clamp(30px,4vw,48px)] leading-[1.02]">
              Three generations.
              <br />
              One vision.
            </h2>
          </div>
          <div style={{ color: "var(--fg-dim)" }} className="text-[15.5px] leading-[1.8]">
            <p>
              Jaguar is a third-generation family business and a vertically integrated
              apparel manufacturer based in Faisalabad, Pakistan — combining
              state-of-the-art technology with skilled craftsmanship since 1984.
            </p>
            <p className="mt-4">
              Heritage, innovation, quality and long-term partnership sit behind
              every stage of the journey you just scrolled through.
            </p>
            <a
              href="/about"
              className="inline-block mt-6 text-[12px] tracking-[0.1em] uppercase border-b pb-1"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              More about Jaguar →
            </a>
          </div>
        </div>
      </section>

      <VerticalIntegration />
      <ProductShowcase compact />
      <ImpactSection compact />
      <GlobalReach />
      <PartnersWall />
      <FinalCTA />
    </main>
  );
}
