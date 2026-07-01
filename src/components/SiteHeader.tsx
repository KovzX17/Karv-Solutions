"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import Icon from "./Icons";
import { SERVICES } from "@/lib/services";
import { COMPANY, whatsapp } from "@/lib/company";

const NAV = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // mobile drawer
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-hairline bg-canvas/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-ink/85 transition-colors hover:text-ink"
              onClick={() => setServicesOpen((o) => !o)}
            >
              Services
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3"
                >
                  <div className="glass grid grid-cols-2 gap-1 rounded-2xl border border-hairline bg-canvas2/95 p-2 shadow-card backdrop-blur-xl">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/${s.slug}`}
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand/[0.06]"
                      >
                        <span
                          className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: `rgba(${s.accentRgb}, 0.14)`,
                            color: s.accent,
                          }}
                        >
                          <Icon name={s.icon} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-sm font-semibold text-ink">
                            {s.brand}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-muted">
                            {s.short}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink/85 transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}

          <a
            href={whatsapp("Hi Karv Solutions — I'd like to get in touch.")}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-full bg-brand px-5 py-2.5 font-display text-sm font-semibold text-canvas shadow-brandSm transition-transform active:scale-95"
          >
            Get in touch
          </a>
        </nav>

        {/* Mobile trigger */}
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/25 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-hairline bg-canvas2 p-5"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <p className="mt-8 px-1 text-xs font-semibold uppercase tracking-widest text-muted">
                Services
              </p>
              <div className="mt-3 space-y-1">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-brand/[0.06]"
                  >
                    <span
                      className="flex h-9 w-9 flex-none items-center justify-center rounded-lg"
                      style={{ backgroundColor: `rgba(${s.accentRgb}, 0.14)`, color: s.accent }}
                    >
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm font-semibold">{s.brand}</span>
                  </Link>
                ))}
              </div>

              <div className="my-5 rule" />

              <div className="space-y-1">
                {NAV.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl p-3 font-display text-base font-medium transition-colors hover:bg-brand/[0.06]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>

              <a
                href={whatsapp("Hi Karv Solutions — I'd like to get in touch.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 rounded-2xl bg-brand px-5 py-4 text-center font-display text-base font-semibold text-canvas shadow-brandSm"
              >
                Get in touch
              </a>
              <p className="mt-4 text-center text-xs text-muted">
                {COMPANY.phoneDisplay}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
