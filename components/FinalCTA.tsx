import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="py-40 text-center">
      <div className="max-w-[800px] mx-auto px-6">
        <h2 className="font-display text-[clamp(34px,5.5vw,64px)] leading-[0.98]">
          Let&apos;s make what&apos;s next.
        </h2>
        <p className="mt-6 text-[16px]" style={{ color: "var(--fg-dim)" }}>
          Your vision. Our expertise.
        </p>
        <Link
          href="/contact"
          className="inline-block mt-10 px-9 py-4 text-[12px] tracking-[0.12em] uppercase border transition-colors"
          style={{ borderColor: "var(--accent)", color: "var(--fg)" }}
        >
          Start a Conversation →
        </Link>
      </div>
    </section>
  );
}
