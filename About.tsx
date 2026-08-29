"use client";

import Reveal from "./Reveal";

const TIMELINE = ["Traditional Security", "Cloud Security", "AI Security", "Autonomous Defense"];

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-40" style={{ background: "var(--graphite)" }}>
      <div className="max-w-[1000px] mx-auto px-6 md:px-12 text-center">
        <Reveal>
          <div className="eyebrow mb-4">About AXION</div>
          <h2 className="font-bold mb-8" style={{ fontSize: "clamp(30px,5vw,58px)", color: "var(--text)" }}>
            Security Is No Longer Static.
          </h2>
          <p className="max-w-2xl mx-auto text-sm md:text-base mb-16" style={{ color: "var(--text-dim)" }}>
            Modern cybersecurity requires intelligence, automation, continuous monitoring, human
            expertise, and adaptive defense working together — not a single firewall and a hope.
            AXION was built around that shift.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
            {TIMELINE.map((stage, i) => (
              <div key={stage} className="flex items-center gap-4 md:gap-2 w-full md:w-auto">
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: i === TIMELINE.length - 1 ? "var(--cyan)" : "transparent",
                      border: "1px solid var(--cyan)",
                      boxShadow: i === TIMELINE.length - 1 ? "0 0 12px var(--cyan)" : "none",
                    }}
                  />
                  <span
                    className="font-mono-sys text-[10px] tracking-widest uppercase whitespace-nowrap"
                    style={{ color: i === TIMELINE.length - 1 ? "var(--cyan)" : "var(--text-dim)" }}
                  >
                    {stage}
                  </span>
                </div>
                {i < TIMELINE.length - 1 && (
                  <div className="hidden md:block flex-1 h-px min-w-[40px]" style={{ background: "var(--line-strong)" }} />
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
