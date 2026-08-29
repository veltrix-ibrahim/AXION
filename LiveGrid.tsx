"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import AnimatedCounter from "./AnimatedCounter";

// Fixed abstract "node" positions (percentage-based) representing global cities.
const NODES = [
  { x: 18, y: 32, label: "NA-01" },
  { x: 28, y: 55, label: "SA-04" },
  { x: 48, y: 22, label: "EU-02" },
  { x: 52, y: 45, label: "AF-03" },
  { x: 68, y: 30, label: "AS-07" },
  { x: 80, y: 55, label: "AS-11" },
  { x: 85, y: 22, label: "AS-02" },
  { x: 38, y: 40, label: "EU-09" },
];

const ROUTES: [number, number][] = [
  [0, 2], [2, 3], [3, 1], [2, 4], [4, 5], [4, 6], [0, 7], [7, 2], [3, 5],
];

export default function LiveGrid() {
  const [threatBlips] = useState(() =>
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: 15 + Math.random() * 70,
      y: 15 + Math.random() * 60,
      delay: i * 1.4,
    }))
  );

  return (
    <section id="live-grid" className="relative py-32 md:py-40 overflow-hidden" style={{ background: "var(--graphite)" }}>
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="eyebrow mb-4">Global Defense Network</div>
          <h2 className="font-bold mb-14" style={{ fontSize: "clamp(28px,4.5vw,52px)", color: "var(--text)" }}>
            The Grid Never Sleeps.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative w-full aspect-[16/9] max-h-[520px] rounded-lg overflow-hidden glass mb-10">
            <div className="grid-bg absolute inset-0 opacity-20" />
            <svg viewBox="0 0 100 70" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
              {ROUTES.map(([a, b], i) => (
                <motion.line
                  key={i}
                  x1={NODES[a].x}
                  y1={NODES[a].y * 0.75}
                  x2={NODES[b].x}
                  y2={NODES[b].y * 0.75}
                  stroke="#00e5ff"
                  strokeWidth={0.15}
                  strokeOpacity={0.35}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.08 }}
                />
              ))}
              {NODES.map((n, i) => (
                <g key={i}>
                  <circle cx={n.x} cy={n.y * 0.75} r={0.9} fill="#00e5ff" opacity={0.9} />
                  <circle cx={n.x} cy={n.y * 0.75} r={1.8} fill="none" stroke="#00e5ff" strokeWidth={0.15} opacity={0.4}>
                    <animate attributeName="r" values="1.8;3.2;1.8" dur="2.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
                  </circle>
                </g>
              ))}
              {threatBlips.map((b) => (
                <circle key={b.id} cx={b.x} cy={b.y * 0.75} r={0.6} fill="#ef4444" opacity={0.8}>
                  <animate attributeName="opacity" values="0;0.8;0" dur="3s" begin={`${b.delay}s`} repeatCount="indefinite" />
                </circle>
              ))}
            </svg>

            <div
              className="absolute top-4 left-4 font-mono-sys text-[9px] tracking-widest uppercase px-2 py-1 rounded"
              style={{ background: "rgba(245,158,11,0.1)", color: "var(--amber)", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              Demo Network Visualization
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "System Status", value: "ONLINE", isText: true },
            { label: "Network Nodes", value: 18492, suffix: "" },
            { label: "Threats Analyzed", value: 2800000, suffix: "+" },
            { label: "Defense Status", value: "ACTIVE", isText: true },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="glass rounded-lg p-5 text-center">
                <div className="font-mono-sys text-[9px] tracking-widest uppercase mb-2" style={{ color: "var(--text-dim)" }}>
                  {stat.label}
                </div>
                <div className="font-bold text-lg md:text-xl" style={{ color: "var(--cyan)" }}>
                  {stat.isText ? (
                    stat.value
                  ) : (
                    <AnimatedCounter value={stat.value as number} suffix={stat.suffix} />
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
