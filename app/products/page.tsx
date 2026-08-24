import ProductShowcase from "@/components/ProductShowcase";

export const metadata = { title: "Products — Jaguar (Pvt) Ltd" };

export default function ProductsPage() {
  return (
    <main className="pt-24">
      <div className="max-w-[1000px] mx-auto px-6 pt-16 pb-4">
        <div className="eyebrow mb-6">Our Products</div>
        <h1 className="font-display text-[clamp(36px,6vw,72px)] leading-[0.98]">
          Knitted garments,
          <br />
          made to scale.
        </h1>
        <p className="mt-6 max-w-[560px] text-[15.5px]" style={{ color: "var(--fg-dim)" }}>
          We manufacture a wide range of knitted garments using premium fabrics and
          modern techniques — from casualwear to boutique childrenswear, plus fully
          custom developments from concept to finished garment.
        </p>
      </div>
      <ProductShowcase />
    </main>
  );
}
