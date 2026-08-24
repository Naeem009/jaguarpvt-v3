"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { nav } from "@/lib/content";

export default function Navigation() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500"
      style={{
        background: solid ? "color-mix(in srgb, var(--bg) 78%, transparent)" : "transparent",
        backdropFilter: solid ? "blur(14px)" : "none",
        borderBottom: solid ? "1px solid var(--line-soft)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-[1400px] mx-auto px-6 md:px-10 h-[76px] flex items-center justify-between">
        <Link href="/" aria-label="Jaguar — home">
          <Logo />
        </Link>
        <ul className="hidden md:flex items-center gap-9">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-[12px] tracking-[0.12em] uppercase transition-opacity hover:opacity-100"
                style={{ color: "var(--fg-dim)" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <span
          className="text-[11px] tracking-[0.15em] uppercase"
          style={{ color: "var(--fg-dim)" }}
        >
          EN
        </span>
      </nav>
    </header>
  );
}
