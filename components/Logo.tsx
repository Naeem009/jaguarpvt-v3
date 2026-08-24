export default function Logo({ size = 26 }: { size?: number }) {
  const h = size * (34 / 32);
  return (
    <span className="inline-flex items-center gap-3">
      <svg width={size} height={h} viewBox="0 0 32 34" fill="none" style={{ overflow: "visible" }}>
        <path d="M9 31C7 25 11 17 17 11" stroke="var(--fg)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M15 33C14 23 17 13 23 7" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M21 34C21 23 23 13 28 5" stroke="var(--fg)" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span
        className="font-display text-[15px] tracking-[0.28em]"
        style={{ color: "var(--fg)" }}
      >
        JAGUAR
      </span>
    </span>
  );
}
