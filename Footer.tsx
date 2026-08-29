import { Globe, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative pt-28 pb-10 border-t overflow-hidden" style={{ borderColor: "var(--line)" }}>
      <div className="grid-bg absolute inset-0 opacity-[0.15] pointer-events-none" />
      <div className="relative max-w-[1360px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div className="max-w-sm">
            <div className="font-mono-sys font-bold text-2xl tracking-[0.15em] mb-3" style={{ color: "var(--text)" }}>
              AXION
            </div>
            <p className="text-sm" style={{ color: "var(--text-dim)" }}>
              Intelligence-driven cybersecurity built to detect, understand, and neutralize
              tomorrow&apos;s threats.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div>
              <div className="eyebrow mb-4">Company</div>
              <ul className="space-y-2.5 text-sm" style={{ color: "var(--text-dim)" }}>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Solutions</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-4">Platform</div>
              <ul className="space-y-2.5 text-sm" style={{ color: "var(--text-dim)" }}>
                <li><a href="#threat-intel">Threat Intelligence</a></li>
                <li><a href="#architecture">Architecture</a></li>
                <li><a href="#dashboard">Dashboard</a></li>
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-4">Connect</div>
              <div className="flex gap-4 mt-1">
                <a href="#" aria-label="Website" style={{ color: "var(--text-dim)" }}><Globe size={16} /></a>
                <a href="#" aria-label="Message" style={{ color: "var(--text-dim)" }}><MessageCircle size={16} /></a>
                <a href="#contact" aria-label="Email" style={{ color: "var(--text-dim)" }}><Mail size={16} /></a>
              </div>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t font-mono-sys text-[10px] tracking-widest uppercase"
          style={{ borderColor: "var(--line)", color: "var(--text-dim)" }}
        >
          <span>© {new Date().getFullYear()} AXION. All rights reserved. — Demo Portfolio Site.</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--cyan)" }} />
            All Systems Operational
          </span>
        </div>
      </div>
    </footer>
  );
}
