"use client";

import { useState } from "react";
import { verticalIntegration } from "@/lib/content";

export default function VerticalIntegration() {
  const [active, setActive] = useState(0);
  const stage = verticalIntegration[active];

  return (
    <section className="section-pad py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="eyebrow mb-5">Vertical Integration</div>
        <h2 className="font-display text-[clamp(30px,4vw,48px)] max-w-[720px]">
          One roof, every stage.
        </h2>

        <div className="grid md:grid-cols-[1.1fr_1fr] gap-14 mt-16 items-start">
          <div
            className="aspect-[16/10] flex items-center justify-center text-center px-8"
            style={{ background: "var(--panel)", border: "1px solid var(--line)" }}
          >
            <div>
              <div className="eyebrow justify-center mb-4">{stage.key.toUpperCase()}</div>
              <p className="text-[15.5px] max-w-[380px] mx-auto" style={{ color: "var(--fg-dim)" }}>
                {stage.copy}
              </p>
              <p className="mt-4 text-[11px] tracking-[0.1em] uppercase" style={{ color: "var(--fg-dim)" }}>
                [PLACEHOLDER: process photography — {stage.key}]
              </p>
            </div>
          </div>

          <ol className="space-y-0">
            {verticalIntegration.map((s, i) => (
              <li key={s.key} className="border-b hairline">
                <button
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="w-full text-left py-4 flex items-center gap-4 transition-opacity"
                  style={{ opacity: active === i ? 1 : 0.55 }}
                  aria-pressed={active === i}
                >
                  <span
                    className="text-[11px] tracking-[0.1em]"
                    style={{ color: active === i ? "var(--accent)" : "var(--fg-dim)" }}
                  >
                    0{i + 1}
                  </span>
                  <span className="font-display text-[18px]">{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
