"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#services", label: "Solutions" },
  { href: "#threat-intel", label: "Threat Intelligence" },
  { href: "#architecture", label: "Technology" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-6 md:px-10 transition-all duration-500"
        style={{
          padding: scrolled ? "14px 40px" : "22px 40px",
          background: scrolled ? "rgba(5,5,5,0.72)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        }}
      >
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="font-mono-sys font-bold text-lg tracking-[0.15em]" style={{ color: "var(--text)" }}>
            AXION
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="font-mono-sys text-[11px] tracking-[0.15em] uppercase transition-colors"
                style={{ color: "var(--text-dim)" }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <div className="hidden sm:flex items-center gap-2 font-mono-sys text-[10px] tracking-widest uppercase" style={{ color: "var(--text-dim)" }}>
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "var(--cyan)", boxShadow: "0 0 6px var(--cyan)" }}
            />
            System Online
          </div>
          <button className="lg:hidden" onClick={() => setMobileOpen((v) => !v)} aria-label="Menu" style={{ color: "var(--text)" }}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[450] flex flex-col items-center justify-center gap-8 lg:hidden"
          style={{ background: "rgba(5,5,5,0.98)" }}
        >
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="font-mono-sys text-sm tracking-[0.2em] uppercase"
              style={{ color: "var(--text)" }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
