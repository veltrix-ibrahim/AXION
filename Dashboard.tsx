"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import AnimatedCounter from "./AnimatedCounter";

const METRICS = [
  { label: "Security Score", value: 94, suffix: "/100" },
  { label: "Detection Rate", value: 99.2, suffix: "%" },
  { label: "AI Confidence", value: 97, suffix: "%" },
  { label: "Network Health", value: 98, suffix: "%" },
];

const BARS = [
  { label: "Threat Level", value: 22, color: "#22c55e" },
  { label: "Encryption Status", value: 100, color: "var(--cyan)" },
  { label: "Active Nodes", value: 87, color: "var(--blue)" },
  { label: "Response Time", value: 91, color: "var(--cyan)" },
];

export default function Dashboard() {
  return (
    <section id="dashboard" className="relative py-32 md:py-40">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="eyebrow">Command Center</div>
            <span
              className="font-mono-sys text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
              style={{ background: "rgba(245,158,11,0.1)", color: "var(--amber)", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              Demo Data
            </span>
          </div>
          <h2 className="font-bold mb-14" style={{ fontSize: "clamp(28px,4.5vw,52px)", color: "var(--text)" }}>
            Real-Time Security Posture.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {METRICS.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className="glass rounded-lg p-6 text-center">
                <div className="font-mono-sys text-[9px] tracking-widest uppercase mb-3" style={{ color: "var(--text-dim)" }}>
                  {m.label}
                </div>
                <div className="font-bold text-3xl" style={{ color: "var(--cyan)" }}>
                  <AnimatedCounter value={m.value} suffix={m.suffix} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="glass rounded-lg p-6 md:p-8">
            <div className="space-y-6">
              {BARS.map((b) => (
                <div key={b.label}>
                  <div className="flex justify-between font-mono-sys text-xs mb-2" style={{ color: "var(--text-dim)" }}>
                    <span>{b.label}</span>
                    <span style={{ color: b.color }}>{b.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--line)" }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: b.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
