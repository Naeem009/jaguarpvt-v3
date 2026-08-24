import Logo from "./Logo";
import { footerColumns, contact } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t hairline pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <Logo size={30} />
            <p className="mt-4 text-[13.5px] max-w-[260px]" style={{ color: "var(--fg-dim)" }}>
              A vertically integrated apparel manufacturer. {contact.addressLine}.
            </p>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h5
                className="text-[11px] tracking-[0.14em] uppercase mb-4"
                style={{ color: "var(--accent)" }}
              >
                {col.title}
              </h5>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l} className="text-[13.5px]" style={{ color: "var(--fg-dim)" }}>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="flex flex-col md:flex-row justify-between gap-2 mt-16 pt-6 border-t text-[12px]"
          style={{ borderColor: "var(--line-soft)", color: "var(--fg-dim)" }}
        >
          <span>© {new Date().getFullYear()} {contact.company}. All rights reserved.</span>
          <span>{contact.email} · {contact.web}</span>
        </div>
      </div>
    </footer>
  );
}
