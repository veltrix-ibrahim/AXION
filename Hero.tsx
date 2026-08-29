"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import ParticleField from "./ParticleField";
import MagneticButton from "./MagneticButton";
import { ChevronDown } from "lucide-react";

const CyberCore = dynamic(() => import("./three/CyberCore"), { ssr: false });

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="grid-bg absolute inset-0 opacity-20" />
      <ParticleField />

      {/* 3D Core positioned behind/beside headline */}
      <div className="absolute inset-0 flex items-center justify-center opacity-80">
        <div className="w-[min(90vw,700px)] h-[min(90vw,700px)]">
          <CyberCore />
        </div>
      </div>

      <div className="relative z-10 text-center px-6 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="eyebrow mb-6"
        >
          Enter the Defense Grid
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
          className="font-bold leading-[0.98] tracking-tight"
          style={{ fontSize: "clamp(38px,7vw,92px)", color: "var(--text)" }}
        >
          DEFEND THE
          <br />
          <span style={{ color: "var(--cyan)", textShadow: "0 0 30px rgba(0,229,255,0.35)" }}>
            DIGITAL FUTURE.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="max-w-xl mx-auto mt-6 text-sm sm:text-base"
          style={{ color: "var(--text-dim)" }}
        >
          Intelligence-driven cybersecurity built to detect, understand, and neutralize
          tomorrow&apos;s threats.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center mt-10 pointer-events-auto"
        >
          <MagneticButton href="#services" className="btn btn-primary">
            Explore the System
          </MagneticButton>
          <MagneticButton href="#contact" className="btn btn-ghost">
            Initiate Defense
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono-sys text-[10px] tracking-widest uppercase"
        style={{ color: "var(--text-dim)" }}
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="w-3.5 h-3.5 animate-bounce" style={{ color: "var(--cyan)" }} />
      </motion.div>
    </section>
  );
}
