"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-[10.5px] tracking-[0.1em] uppercase" style={{ color: "var(--fg-dim)" }}>
          Your Name
        </label>
        <input
          required
          name="name"
          type="text"
          placeholder="Jane Doe"
          className="w-full bg-transparent border-b py-3 mt-2 outline-none"
          style={{ borderColor: "var(--line)", color: "var(--fg)" }}
        />
      </div>
      <div>
        <label className="text-[10.5px] tracking-[0.1em] uppercase" style={{ color: "var(--fg-dim)" }}>
          Your Email
        </label>
        <input
          required
          name="email"
          type="email"
          placeholder="jane@brand.com"
          className="w-full bg-transparent border-b py-3 mt-2 outline-none"
          style={{ borderColor: "var(--line)", color: "var(--fg)" }}
        />
      </div>
      <div>
        <label className="text-[10.5px] tracking-[0.1em] uppercase" style={{ color: "var(--fg-dim)" }}>
          Message
        </label>
        <textarea
          required
          name="message"
          placeholder="Tell us about your project..."
          className="w-full bg-transparent border-b py-3 mt-2 outline-none h-24 resize-none"
          style={{ borderColor: "var(--line)", color: "var(--fg)" }}
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="px-8 py-4 text-[12px] tracking-[0.1em] uppercase"
        style={{ background: "var(--fg)", color: "var(--bg)" }}
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "sent" && (
        <p className="text-[12px]" style={{ color: "var(--accent)" }}>
          Message received — we&apos;ll be in touch shortly.
        </p>
      )}
      {status === "error" && (
        <p className="text-[12px] text-red-500">Something went wrong — please email us directly.</p>
      )}
    </form>
  );
}
