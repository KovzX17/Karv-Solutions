import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icons";
import { SERVICES } from "@/lib/services";
import { COMPANY, whatsapp, CONTACT_MAILTO } from "@/lib/company";

const COMPANY_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.22 8.24c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42l-.48-.01c-.16 0-.43.06-.65.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.74 2.66 4.22 3.73.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative mt-20 border-t border-hairline">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand + contact */}
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {COMPANY.descriptor}
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={whatsapp("Hi Karv Solutions — I'd like to get in touch.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ink/85 transition-colors hover:text-brand"
              >
                <Icon name="phone" className="h-4 w-4 text-brand" />
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={CONTACT_MAILTO}
                className="flex items-center gap-2.5 text-ink/85 transition-colors hover:text-brand"
              >
                <Icon name="mail" className="h-4 w-4 text-brand" />
                {COMPANY.email}
              </a>
              <div className="flex items-center gap-2.5 text-ink/85">
                <Icon name="pin" className="h-4 w-4 text-brand" />
                {COMPANY.city}
              </div>
            </div>
            <a
              href={whatsapp("Hi Karv Solutions — I'd like to get in touch.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink/85 transition-colors hover:border-brand/50 hover:text-brand"
            >
              <WhatsAppIcon />
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
              Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="group flex items-center gap-2.5 text-sm text-ink/80 transition-colors hover:text-ink"
                  >
                    <span
                      className="h-1.5 w-1.5 flex-none rounded-full"
                      style={{ backgroundColor: s.accent }}
                    />
                    {s.brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
              Company
            </h4>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-ink/80 transition-colors hover:text-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <span>
            © {COMPANY.year} {COMPANY.legalName}. All rights reserved.
          </span>
          <span>Healthcare · Marketing · Astrology · Education · Hospitality · Technology</span>
        </div>
      </div>
    </footer>
  );
}
