"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const LAYERS = [
  { name: "User", detail: "Endpoint hygiene, device posture checks, and behavioral baselining." },
  { name: "Identity", detail: "Multi-factor authentication, least-privilege access, and continuous session validation." },
  { name: "Application", detail: "Secure SDLC, dependency scanning, and runtime application self-protection." },
  { name: "Network", detail: "Segmentation, intrusion detection, and encrypted transport across all links." },
  { name: "Cloud", detail: "Posture management, workload isolation, and misconfiguration detection." },
  { name: "Data", detail: "Encryption at rest and in transit, tokenization, and access auditing." },
  { name: "AI Defense Core", detail: "Correlates signal across every layer above to detect and respond autonomously." },
];

export default function Architecture() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="architecture" className="relative py-32 md:py-40">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="eyebrow mb-4">Technology</div>
          <h2 className="font-bold mb-14" style={{ fontSize: "clamp(28px,4.5vw,52px)", color: "var(--text)" }}>
            Layered Security Architecture.
          </h2>
        </Reveal>

        <div className="space-y-2">
          {LAYERS.map((layer, i) => {
            const isCore = i === LAYERS.length - 1;
            const isHovered = hovered === i;
            return (
              <Reveal key={layer.name} delay={i * 0.04}>
                <motion.div
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="relative rounded-lg px-6 py-5 flex items-center justify-between gap-6 cursor-none overflow-hidden"
                  style={{
                    background: isCore ? "rgba(0,229,255,0.06)" : "rgba(11,15,20,0.5)",
                    border: `1px solid ${isHovered ? "var(--line-strong)" : "var(--line)"}`,
                  }}
                  animate={{ x: isHovered ? 8 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono-sys text-xs" style={{ color: "var(--cyan)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="font-semibold"
                      style={{ color: isCore ? "var(--cyan)" : "var(--text)" }}
                    >
                      {layer.name}
                    </span>
                  </div>
                  <motion.span
                    initial={false}
                    animate={{ opacity: isHovered ? 1 : 0, width: isHovered ? "auto" : 0 }}
                    className="text-xs font-mono-sys hidden md:block text-right max-w-[55%] overflow-hidden whitespace-nowrap text-ellipsis"
                    style={{ color: "var(--text-dim)" }}
                  >
                    {layer.detail}
                  </motion.span>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
