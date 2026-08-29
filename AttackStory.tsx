"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Activity, Crosshair, ShieldAlert, ShieldCheck, Lock } from "lucide-react";
import Reveal from "./Reveal";

const STAGES = [
  { num: "01", title: "Threat Detected", icon: Search, desc: "Anomalous traffic pattern flagged by behavioral monitoring." },
  { num: "02", title: "Anomaly Analyzed", icon: Activity, desc: "AI correlation engine cross-references telemetry across endpoints." },
  { num: "03", title: "Attack Vector Identified", icon: Crosshair, desc: "Entry point and exploitation method are isolated and confirmed." },
  { num: "04", title: "Defense Protocol Activated", icon: ShieldAlert, desc: "Automated containment rules are deployed across the network." },
  { num: "05", title: "Threat Contained", icon: Lock, desc: "Malicious process is isolated, preventing lateral movement." },
  { num: "06", title: "System Secured", icon: ShieldCheck, desc: "Full system integrity verified and incident logged for review." },
];

export default function AttackStory() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-32 md:py-40" style={{ background: "var(--graphite)" }}>
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="eyebrow mb-4">Simulation</div>
          <h2 className="font-bold mb-4" style={{ fontSize: "clamp(26px,4.2vw,48px)", color: "var(--text)" }}>
            What Happens When the System Is Attacked?
          </h2>
          <p className="max-w-xl text-sm mb-14" style={{ color: "var(--text-dim)" }}>
            A step-by-step walkthrough of AXION&apos;s automated response pipeline, from first
            detection to full containment.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[280px_1fr] gap-10">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {STAGES.map((s, i) => (
              <button
                key={s.num}
                onClick={() => setActive(i)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-left shrink-0 transition-colors duration-300"
                style={{
                  background: active === i ? "rgba(0,229,255,0.08)" : "transparent",
                  border: `1px solid ${active === i ? "var(--line-strong)" : "transparent"}`,
                }}
              >
                <span
                  className="font-mono-sys text-xs w-6"
                  style={{ color: active === i ? "var(--cyan)" : "var(--text-dim)" }}
                >
                  {s.num}
                </span>
                <span
                  className="text-sm whitespace-nowrap"
                  style={{ color: active === i ? "var(--text)" : "var(--text-dim)" }}
                >
                  {s.title}
                </span>
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-xl p-8 md:p-12 flex flex-col items-center text-center justify-center min-h-[320px]"
          >
            {(() => {
              const Icon = STAGES[active].icon;
              return (
                <motion.div
                  key={`icon-${active}`}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: "rgba(0,229,255,0.08)", border: "1px solid var(--line-strong)" }}
                >
                  <Icon className="w-7 h-7" style={{ color: "var(--cyan)" }} />
                </motion.div>
              );
            })()}
            <div className="font-mono-sys text-xs tracking-widest uppercase mb-2" style={{ color: "var(--cyan)" }}>
              Stage {STAGES[active].num}
            </div>
            <h3 className="font-bold text-2xl mb-3" style={{ color: "var(--text)" }}>
              {STAGES[active].title}
            </h3>
            <p className="max-w-md text-sm" style={{ color: "var(--text-dim)" }}>
              {STAGES[active].desc}
            </p>

            <div className="flex gap-1.5 mt-8">
              {STAGES.map((_, i) => (
                <div
                  key={i}
                  className="h-1 rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? 24 : 8,
                    background: i === active ? "var(--cyan)" : "var(--line-strong)",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
