import ContactForm from "@/components/ContactForm";
import { contact } from "@/lib/content";

export const metadata = { title: "Contact — Jaguar (Pvt) Ltd" };

export default function ContactPage() {
  return (
    <main className="pt-40 pb-32">
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="eyebrow mb-6">Contact</div>
        <h1 className="font-display text-[clamp(36px,6vw,72px)] leading-[0.98]">
          We are here
          <br />
          to help.
        </h1>

        <div className="grid md:grid-cols-2 gap-16 mt-20">
          <div className="space-y-6">
            <div className="flex gap-4 py-4 border-b hairline">
              <span className="w-24 text-[11px] tracking-[0.08em] uppercase" style={{ color: "var(--fg-dim)" }}>
                Factory
              </span>
              <span className="text-[14px]">{contact.addressLine}</span>
            </div>
            <div className="flex gap-4 py-4 border-b hairline">
              <span className="w-24 text-[11px] tracking-[0.08em] uppercase" style={{ color: "var(--fg-dim)" }}>
                Email
              </span>
              <span className="text-[14px]">{contact.email}</span>
            </div>
            <div className="flex gap-4 py-4 border-b hairline">
              <span className="w-24 text-[11px] tracking-[0.08em] uppercase" style={{ color: "var(--fg-dim)" }}>
                Web
              </span>
              <span className="text-[14px]">{contact.web}</span>
            </div>
            <div
              className="mt-8 aspect-[4/3] flex items-center justify-center text-[10px] tracking-[0.1em] uppercase"
              style={{ background: "var(--panel)", color: "var(--fg-dim)" }}
            >
              [PLACEHOLDER: map embed]
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
