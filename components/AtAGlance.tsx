"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";

function Counter({ value, format }: { value: number; format: "year" | "plain" | "plus" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done) {
            setDone(true);
            if (reduced) {
              el.textContent = format === "year" ? String(value) : value.toLocaleString() + (format === "plus" ? "+" : "");
              return;
            }
            const start = performance.now();
            const dur = 1200;
            const tick = (now: number) => {
              const p = Math.min((now - start) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              const v = Math.round(eased * value);
              el.textContent = format === "year" ? String(v) : v.toLocaleString() + (format === "plus" ? "+" : "");
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, format, done]);

  return (
    <div ref={ref} className="font-display text-[clamp(26px,3.4vw,40px)]" style={{ color: "var(--accent)" }}>
      0
    </div>
  );
}

export default function AtAGlance() {
  return (
    <section className="py-24 border-y hairline">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-5">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="text-center py-6 border-line"
              style={{ borderRight: i < stats.length - 1 ? "1px solid var(--line)" : "none" }}
            >
              <Counter value={s.value} format={s.format} />
              <div
                className="mt-2 text-[10.5px] tracking-[0.14em] uppercase"
                style={{ color: "var(--fg-dim)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
