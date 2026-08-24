"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journeyStages } from "@/lib/content";

/**
 * HOW THIS WORKS (see README for the full explanation):
 * - One pinned, full-viewport section.
 * - GSAP ScrollTrigger maps scroll position 1:1 to a progress value 0–1
 *   across the length of the pin (scrub: 1, not autoplay).
 * - Canvas2D redraws the current manufacturing stage every frame from
 *   that single progress value — scrolling back down simply re-evaluates
 *   the same function at a lower value, so reverse "just happens" for free.
 * - Text overlays (stage label / title / copy) are real DOM, updated via
 *   refs (not React state) so we never re-render React on scroll — only
 *   the canvas and a handful of style writes happen per frame.
 * - The visuals here are deliberately abstract/generative placeholders
 *   (see [PLACEHOLDER] notes in lib/content.ts) standing in for real
 *   macro photography / footage of each stage, which is a straight
 *   swap-in later: replace the relevant drawStage() case with an
 *   image/video-sequence draw call at the same progress value.
 */

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function getPalette() {
  const dark = typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return dark
    ? { bg: "#0a0a0b", fg: "#efe8db", fgDim: "#a89f8f", accent: "#b28c56" }
    : { bg: "#f6f3ee", fg: "#16140f", fgDim: "#6b6559", accent: "#8a6a3d" };
}

function hexToRgb(hex: string) {
  const v = parseInt(hex.slice(1), 16);
  return { r: (v >> 16) & 255, g: (v >> 8) & 255, b: v & 255 };
}

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ManufacturingJourney() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const idxRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = wrap.clientWidth; h = wrap.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const N = journeyStages.length; // 8 stages -> 7 transitions
    let lastLabel = -1;

    function drawFibre(t: number, alpha: number, pal: ReturnType<typeof getPalette>) {
      const rgb = hexToRgb(pal.fg);
      ctx.save(); ctx.globalAlpha = alpha;
      for (let i = 0; i < 160; i++) {
        const seed = i * 13.37;
        const ang = seed % (Math.PI * 2);
        const rad = (0.15 + 0.5 * ((i % 23) / 23)) * Math.min(w, h) * (0.5 + t * 0.15);
        const x = w / 2 + Math.cos(ang + t * 1.2) * rad;
        const y = h / 2 + Math.sin(ang * 1.3 + t) * rad * 0.6;
        const r = 1 + (i % 4);
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${0.5 + 0.4 * Math.sin(i)})`;
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawYarn(t: number, alpha: number, pal: ReturnType<typeof getPalette>) {
      ctx.save(); ctx.globalAlpha = alpha;
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 2;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const p = i / 60;
          const y = h * 0.15 + p * h * 0.7;
          const x = w / 2 + Math.sin(p * Math.PI * 8 + k * 2.1 + t * 2) * (18 + t * 10);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.globalAlpha = alpha * (0.5 + 0.2 * k);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawKnit(t: number, alpha: number, pal: ReturnType<typeof getPalette>, dyeT = 0) {
      ctx.save(); ctx.globalAlpha = alpha;
      const cols = 18, rows = 22;
      const gw = Math.min(w, h) * 0.55, gh = gw * 1.25;
      const x0 = w / 2 - gw / 2, y0 = h / 2 - gh / 2;
      const cellW = gw / cols, cellH = gh / rows;
      const revealCols = Math.ceil(cols * Math.min(1, t * 1.3));
      const rgb = hexToRgb(pal.fg);
      const accentRgb = hexToRgb(pal.accent);
      for (let cx = 0; cx < revealCols; cx++) {
        for (let cy = 0; cy < rows; cy++) {
          const x = x0 + cx * cellW + cellW / 2;
          const y = y0 + cy * cellH + cellH / 2;
          const c = dyeT > 0
            ? { r: lerp(rgb.r, accentRgb.r, dyeT), g: lerp(rgb.g, accentRgb.g, dyeT), b: lerp(rgb.b, accentRgb.b, dyeT) }
            : rgb;
          ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},0.55)`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y, cellW * 0.42, Math.PI * 0.15, Math.PI * 1.1);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

    // simplified garment-piece silhouettes for cutting/sewing/finishing/final
    const pieces = [
      { key: "front", flat: [0, 0], spread: [-0.16, -0.05], asm: [0, 0.02], w: 0.22, h: 0.34 },
      { key: "back", flat: [0, 0], spread: [0.16, -0.05], asm: [0, -0.16], w: 0.22, h: 0.34 },
      { key: "sleeveL", flat: [0, 0], spread: [-0.34, 0.14], asm: [-0.19, 0.05], w: 0.09, h: 0.24 },
      { key: "sleeveR", flat: [0, 0], spread: [0.34, 0.14], asm: [0.19, 0.05], w: 0.09, h: 0.24 },
      { key: "hood", flat: [0, 0], spread: [0, 0.32], asm: [0, 0.2], w: 0.16, h: 0.12 },
    ];

    function drawPanels(t: number, alpha: number, pal: ReturnType<typeof getPalette>, mode: "cut" | "sew") {
      ctx.save(); ctx.globalAlpha = alpha;
      const cx = w / 2, cy = h / 2, scale = Math.min(w, h);
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 1.6;
      pieces.forEach((p) => {
        const from = mode === "cut" ? p.flat : p.spread;
        const to = mode === "cut" ? p.spread : p.asm;
        const px = cx + lerp(from[0], to[0], t) * scale;
        const py = cy + lerp(from[1], to[1], t) * scale;
        const pw = p.w * scale, ph = p.h * scale;
        ctx.strokeRect(px - pw / 2, py - ph / 2, pw, ph);
        if (mode === "sew" && t > 0.5) {
          ctx.save();
          ctx.globalAlpha = alpha * ((t - 0.5) * 2);
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = pal.accent;
          ctx.strokeRect(px - pw / 2 + 4, py - ph / 2 + 4, pw - 8, ph - 8);
          ctx.restore();
        }
      });
      ctx.restore();
    }

    function drawFinished(t: number, alpha: number, pal: ReturnType<typeof getPalette>, withMarks: boolean) {
      ctx.save(); ctx.globalAlpha = alpha;
      const cx = w / 2, cy = h / 2, scale = Math.min(w, h);
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 1.8;
      pieces.forEach((p) => {
        const px = cx + p.asm[0] * scale, py = cy + p.asm[1] * scale;
        const pw = p.w * scale, ph = p.h * scale;
        ctx.strokeRect(px - pw / 2, py - ph / 2, pw, ph);
      });
      if (withMarks) {
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.arc(cx, cy + 0.02 * scale, 3 + t * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function draw(progress: number) {
      const pal = getPalette();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const s = progress * (N - 1);
      const seg = Math.min(N - 2, Math.floor(s));
      const t = s - seg;

      const drawByStage = (i: number, localT: number, alpha: number) => {
        if (alpha <= 0.002) return;
        switch (journeyStages[i].key) {
          case "fibre": drawFibre(localT, alpha, pal); break;
          case "yarn": drawYarn(localT, alpha, pal); break;
          case "knitting": drawKnit(localT, alpha, pal); break;
          case "dyeing": drawKnit(1, alpha, pal, localT); break;
          case "cutting": drawPanels(localT, alpha, pal, "cut"); break;
          case "sewing": drawPanels(localT, alpha, pal, "sew"); break;
          case "finishing": drawFinished(localT, alpha, pal, true); break;
          case "final": drawFinished(1, alpha, pal, true); break;
        }
      };

      drawByStage(seg, t, 1 - t);
      drawByStage(seg + 1, t, t);

      // ---- text overlay (direct DOM writes, no React re-render) ----
      const labelIndex = Math.round(progress * (N - 1));
      if (labelIndex !== lastLabel) {
        lastLabel = labelIndex;
        const stage = journeyStages[labelIndex];
        if (idxRef.current) idxRef.current.textContent = stage.label;
        if (titleRef.current) titleRef.current.textContent = stage.title;
        if (copyRef.current) copyRef.current.textContent = stage.copy;
        if (subRef.current) subRef.current.textContent = stage.sub ?? "";
      }
      if (hintRef.current) hintRef.current.style.opacity = progress > 0.03 ? "0" : "1";
    }

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: "top top",
      end: "+=650%",
      pin: true,
      scrub: 1,
      onUpdate: (self) => draw(self.progress),
    });

    draw(0);

    return () => {
      st.kill();
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  if (reduced) {
    // Accessible, static fallback — same content, no pinned scroll-scrub.
    return (
      <section className="py-32 px-6 md:px-10 max-w-[1000px] mx-auto text-center">
        <div className="eyebrow justify-center mb-6">From Fabric to Fashion</div>
        <h2 className="font-display text-[clamp(32px,6vw,64px)] leading-[0.98]">
          JAGUAR
        </h2>
        <p className="mt-4" style={{ color: "var(--fg-dim)" }}>
          APPAREL · INNOVATION · BEYOND — SINCE 1984
        </p>
        <p className="mt-8 max-w-[560px] mx-auto text-[15px]" style={{ color: "var(--fg-dim)" }}>
          From fibre to yarn, knitting to dyeing, cutting to sewing, finishing to final
          garment — Jaguar controls every stage of the journey, under one roof.
        </p>
      </section>
    );
  }

  return (
    <section ref={wrapRef} className="relative h-screen overflow-hidden" style={{ background: "var(--bg)" }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-[14%] pointer-events-none px-6 text-center">
        <div ref={idxRef} className="eyebrow justify-center mb-5">FROM FABRIC TO FASHION.</div>
        <h2 ref={titleRef} className="font-display text-[clamp(28px,5vw,52px)] leading-none" style={{ color: "var(--fg)" }}>
          Fibre
        </h2>
        <p ref={copyRef} className="mt-3 text-[15px]" style={{ color: "var(--fg-dim)" }}>
          Designed for what&apos;s next.
        </p>
        <div ref={subRef} className="mt-2 text-[12px] tracking-[0.15em] uppercase" style={{ color: "var(--accent)" }} />
      </div>
      <div
        ref={hintRef}
        className="absolute left-1/2 -translate-x-1/2 bottom-8 text-[10.5px] tracking-[0.25em] uppercase transition-opacity duration-500"
        style={{ color: "var(--fg-dim)" }}
      >
        Scroll to begin ↓
      </div>
    </section>
  );
}
