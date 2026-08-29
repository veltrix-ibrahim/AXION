"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  "INITIALIZING SECURITY PROTOCOL...",
  "CONNECTING GLOBAL DEFENSE NETWORK...",
  "ENCRYPTION: ACTIVE",
  "THREAT INTELLIGENCE: ONLINE",
  "SYSTEM STATUS: SECURE",
];

export default function Loader({ onDone }: { onDone: () => void }) {
  const [isReduced] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [visible, setVisible] = useState(!isReduced);
  const [shown, setShown] = useState<number>(0);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    if (isReduced) {
      onDone();
      return;
    }

    let i = 0;
    const stepDelay = 420;
    const interval = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= LINES.length) {
        clearInterval(interval);
        setScanning(true);
        setTimeout(() => {
          setVisible(false);
          onDone();
        }, 1100);
      }
    }, stepDelay);

    // Safety timeout in case something stalls
    const safety = setTimeout(() => {
      setVisible(false);
      onDone();
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(safety);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setVisible(false);
        onDone();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function skip() {
    setVisible(false);
    onDone();
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "var(--black)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid-bg absolute inset-0 opacity-30" />
          <div className="relative z-10 w-[min(90vw,560px)] font-mono-sys text-[13px] leading-8">
            {LINES.slice(0, shown).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2"
                style={{ color: i === LINES.length - 1 ? "var(--cyan)" : "var(--text-dim)" }}
              >
                <span style={{ color: "var(--cyan)" }}>{">"}</span>
                <span className={i === shown - 1 ? "cursor-blink" : ""}>{line}</span>
              </motion.div>
            ))}
          </div>

          {scanning && (
            <motion.div
              initial={{ scaleX: 0, opacity: 0.8 }}
              animate={{ scaleX: 1, opacity: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute left-0 right-0 h-px"
              style={{
                top: "50%",
                background: "linear-gradient(90deg, transparent, var(--cyan), transparent)",
                boxShadow: "0 0 20px var(--cyan)",
              }}
            />
          )}

          <button
            onClick={skip}
            className="absolute bottom-8 right-8 font-mono-sys text-[10px] tracking-widest uppercase"
            style={{ color: "var(--text-dim)" }}
          >
            Skip [ESC]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
