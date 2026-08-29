"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bug, Fish, Lock, Zap, Network, DatabaseZap, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const THREATS = [
  {
    id: "malware",
    label: "Malware",
    icon: Bug,
    severity: "High",
    desc: "Malicious code designed to damage, disrupt, or gain unauthorized access to systems.",
    vector: "Infected attachments, drive-by downloads, compromised software packages.",
  },
  {
    id: "phishing",
    label: "Phishing",
    icon: Fish,
    severity: "Medium",
    desc: "Deceptive messages designed to trick users into revealing credentials or sensitive data.",
    vector: "Spoofed emails, lookalike domains, social engineering.",
  },
  {
    id: "ransomware",
    label: "Ransomware",
    icon: Lock,
    severity: "Critical",
    desc: "Encrypts victim data and demands payment for restoration of access.",
    vector: "Unpatched RDP endpoints, phishing payloads, supply-chain compromise.",
  },
  {
    id: "zeroday",
    label: "Zero-Day",
    icon: Zap,
    severity: "Critical",
    desc: "Exploits an unknown or unpatched vulnerability before a fix is available.",
    vector: "Undisclosed software flaws, targeted exploit chains.",
  },
  {
    id: "botnet",
    label: "Botnet",
    icon: Network,
    severity: "High",
    desc: "A network of compromised devices remotely controlled for coordinated attacks.",
    vector: "IoT device compromise, credential stuffing, DDoS staging.",
  },
  {
    id: "breach",
    label: "Data Breach",
    icon: DatabaseZap,
    severity: "High",
    desc: "Unauthorized access resulting in exposure or exfiltration of sensitive data.",
    vector: "Misconfigured storage, insider threats, credential leaks.",
  },
];

const SEVERITY_COLOR: Record<string, string> = {
  Medium: "var(--amber)",
  High: "#ff8a3d",
  Critical: "var(--red)",
};

export default function ThreatIntel() {
  const [active, setActive] = useState<string | null>(null);
  const [neutralized, setNeutralized] = useState<Record<string, boolean>>({});

  const activeThreat = THREATS.find((t) => t.id === active);

  function handleSelect(id: string) {
    setActive(id);
    setTimeout(() => {
      setNeutralized((prev) => ({ ...prev, [id]: true }));
    }, 900);
  }

  return (
    <section id="threat-intel" className="relative py-32 md:py-40 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="eyebrow">Threat Intelligence</div>
            <span
              className="font-mono-sys text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
              style={{ background: "rgba(245,158,11,0.1)", color: "var(--amber)", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              Demo / Simulation
            </span>
          </div>
          <h2 className="font-bold mb-4" style={{ fontSize: "clamp(28px,4.5vw,52px)", color: "var(--text)" }}>
            Live Threat Vectors
          </h2>
          <p className="max-w-xl text-sm mb-14" style={{ color: "var(--text-dim)" }}>
            Select a threat class below to see how AXION&apos;s defense pipeline would identify,
            analyze, and neutralize it. All data on this panel is simulated for demonstration.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {THREATS.map((t, i) => {
            const Icon = t.icon;
            const isActive = active === t.id;
            const isDone = neutralized[t.id];
            return (
              <Reveal key={t.id} delay={i * 0.05}>
                <button
                  onClick={() => handleSelect(t.id)}
                  data-cursor="threat"
                  className="w-full text-left p-5 rounded-lg transition-all duration-300 relative overflow-hidden"
                  style={{
                    background: isActive ? "rgba(0,229,255,0.06)" : "rgba(11,15,20,0.6)",
                    border: `1px solid ${isActive ? "var(--line-strong)" : "var(--line)"}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-5 h-5" style={{ color: isDone ? "#22c55e" : SEVERITY_COLOR[t.severity] }} />
                    <span
                      className="font-mono-sys text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
                      style={{ color: isDone ? "#22c55e" : SEVERITY_COLOR[t.severity], border: `1px solid currentColor` }}
                    >
                      {isDone ? "Neutralized" : t.severity}
                    </span>
                  </div>
                  <div className="font-semibold text-sm mb-1" style={{ color: "var(--text)" }}>
                    {t.label}
                  </div>
                  <div className="font-mono-sys text-[10px]" style={{ color: "var(--text-dim)" }}>
                    Click to analyze
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeThreat && (
            <motion.div
              key={activeThreat.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-lg p-6 md:p-8 overflow-hidden"
            >
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <div className="max-w-xl">
                  <div className="font-mono-sys text-[10px] tracking-widest uppercase mb-2" style={{ color: "var(--cyan)" }}>
                    Threat Analysis Panel
                  </div>
                  <h3 className="font-bold text-xl mb-3" style={{ color: "var(--text)" }}>
                    {activeThreat.label}
                  </h3>
                  <p className="text-sm mb-4" style={{ color: "var(--text-dim)" }}>
                    {activeThreat.desc}
                  </p>
                  <div className="font-mono-sys text-xs" style={{ color: "var(--text-dim)" }}>
                    <span style={{ color: "var(--cyan)" }}>VECTOR:</span> {activeThreat.vector}
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  {neutralized[activeThreat.id] ? (
                    <>
                      <ShieldCheck className="w-10 h-10" style={{ color: "#22c55e" }} />
                      <span className="font-mono-sys text-[10px] tracking-widest uppercase" style={{ color: "#22c55e" }}>
                        Threat Contained
                      </span>
                    </>
                  ) : (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-10 h-10 rounded-full border-2 border-dashed"
                        style={{ borderColor: "var(--cyan)" }}
                      />
                      <span className="font-mono-sys text-[10px] tracking-widest uppercase" style={{ color: "var(--cyan)" }}>
                        Analyzing...
                      </span>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
