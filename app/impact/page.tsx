import ImpactSection from "@/components/ImpactSection";

export const metadata = { title: "Our Impact — Jaguar (Pvt) Ltd" };

export default function ImpactPage() {
  return (
    <main className="pt-24">
      <div className="max-w-[1000px] mx-auto px-6 pt-16 pb-4">
        <div className="eyebrow mb-6">Our Impact</div>
        <h1 className="font-display text-[clamp(36px,6vw,72px)] leading-[0.98]">
          Responsible,
          <br />
          by design.
        </h1>
      </div>
      <ImpactSection />
    </main>
  );
}
