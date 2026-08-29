"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Siren, Cloud, Code2, Bug, Activity, Plus } from "lucide-react";
import Reveal from "./Reveal";

const SERVICES = [
  {
    id: "ai-detect",
    icon: Brain,
    title: "AI Threat Detection",
    short: "Advanced intelligence systems designed to identify suspicious activity.",
    detail:
      "Behavioral models trained on network and endpoint telemetry flag anomalies in real time, reducing detection time from days to seconds.",
  },
  {
    id: "incident",
    icon: Siren,
    title: "Incident Response",
    short: "Rapid analysis and response workflows for security incidents.",
    detail:
      "A structured playbook-driven process — triage, containment, eradication, recovery — backed by an on-call response team.",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Security",
    short: "Protect cloud infrastructure, workloads, identities, and data.",
    detail:
      "Continuous posture management across AWS, Azure, and GCP with identity governance and workload runtime protection.",
  },
  {
    id: "appsec",
    icon: Code2,
    title: "Application Security",
    short: "Secure applications throughout the development lifecycle.",
    detail:
      "SAST/DAST integrated into CI/CD, dependency scanning, and secure-by-design architecture reviews from day one.",
  },
  {
    id: "pentest",
    icon: Bug,
    title: "Penetration Testing",
    short: "Identify vulnerabilities before attackers can exploit them.",
    detail:
      "Manual and automated adversarial testing against networks, applications, and cloud environments with actionable remediation reports.",
  },
  {
    id: "monitoring",
    icon: Activity,
    title: "Security Monitoring",
    short: "Continuous visibility into the digital environment.",
    detail:
      "24/7 log aggregation, correlation, and alerting across your entire stack, tuned to cut noise and surface real signal.",
  },
];

export default function Services() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="services" className="relative py-32 md:py-40">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="eyebrow mb-4">Solutions</div>
          <h2 className="font-bold mb-14" style={{ fontSize: "clamp(28px,4.5vw,52px)", color: "var(--text)" }}>
            Full-Spectrum Defense.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-4">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const isOpen = expanded === s.id;
            return (
              <Reveal key={s.id} delay={i * 0.05}>
                <motion.div
                  layout
                  className="rounded-lg p-6 cursor-none relative overflow-hidden"
                  style={{
                    background: "rgba(11,15,20,0.6)",
                    border: `1px solid ${isOpen ? "var(--line-strong)" : "var(--line)"}`,
                  }}
                  onClick={() => setExpanded(isOpen ? null : s.id)}
                  whileHover={{ borderColor: "var(--line-strong)" }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "rgba(0,229,255,0.08)", border: "1px solid var(--line)" }}
                    >
                      <Icon className="w-5 h-5" style={{ color: "var(--cyan)" }} />
                    </div>
                    <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                      <Plus className="w-4 h-4" style={{ color: "var(--text-dim)" }} />
                    </motion.div>
                  </div>

                  <h3 className="font-semibold text-base mt-4 mb-2" style={{ color: "var(--text)" }}>
                    {s.title}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                    {s.short}
                  </p>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div
                          className="mt-4 pt-4 text-sm font-mono-sys leading-relaxed"
                          style={{ borderTop: "1px solid var(--line)", color: "var(--text-dim)" }}
                        >
                          {s.detail}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
