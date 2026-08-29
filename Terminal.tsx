"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

type Line = { type: "cmd" | "out"; text: string };

const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  scan       — run a simulated network scan",
    "  status     — show current system status",
    "  threats    — list recently neutralized threats",
    "  clear      — clear the terminal",
  ],
  scan: [
    "scanning network...",
    "analyzing traffic...",
    "detecting anomalies...",
    "validating identity...",
    "encrypting data...",
    "threat neutralized.",
  ],
  status: ["SYSTEM STATUS: SECURE", "ENCRYPTION: ACTIVE", "AI DEFENSE CORE: ONLINE"],
  threats: [
    "[NEUTRALIZED] Ransomware — contained in 1.2s",
    "[NEUTRALIZED] Phishing attempt — blocked at gateway",
    "[NEUTRALIZED] Botnet C2 traffic — connection terminated",
  ],
};

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: "out", text: "AXION SECURE TERMINAL — type 'help' to see available commands." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Only auto-scroll the terminal's own output panel — never the page.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  function runCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setLines((prev) => [...prev, { type: "cmd", text: cmd }]);

    if (cmd === "clear") {
      setTimeout(() => setLines([]), 100);
      return;
    }

    const output = COMMANDS[cmd] ?? [`command not found: ${cmd}`, "type 'help' for a list of commands."];
    setBusy(true);
    output.forEach((line, i) => {
      setTimeout(() => {
        setLines((prev) => [...prev, { type: "out", text: line }]);
        if (i === output.length - 1) setBusy(false);
      }, (i + 1) * 350);
    });
  }

  return (
    <section className="relative py-32 md:py-40" style={{ background: "var(--graphite)" }}>
      <div className="max-w-[900px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="eyebrow mb-4">System Access</div>
          <h2 className="font-bold mb-4" style={{ fontSize: "clamp(26px,4.2vw,48px)", color: "var(--text)" }}>
            Interact With the Terminal.
          </h2>
          <p className="text-sm mb-10" style={{ color: "var(--text-dim)" }}>
            A fully simulated terminal — try <code className="font-mono-sys" style={{ color: "var(--cyan)" }}>scan</code>,{" "}
            <code className="font-mono-sys" style={{ color: "var(--cyan)" }}>status</code>, or{" "}
            <code className="font-mono-sys" style={{ color: "var(--cyan)" }}>help</code>. No real system commands are executed.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="rounded-lg overflow-hidden glass"
            onClick={() => document.getElementById("term-input")?.focus()}
          >
            <div
              className="flex items-center gap-2 px-4 py-3 border-b"
              style={{ borderColor: "var(--line)" }}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ef4444" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--amber)" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#22c55e" }} />
              <span className="font-mono-sys text-[10px] ml-3" style={{ color: "var(--text-dim)" }}>
                axion@secure-terminal — simulated
              </span>
            </div>
            <div className="p-5 h-[320px] overflow-y-auto font-mono-sys text-xs leading-6" ref={outputRef}>
              {lines.map((l, i) => (
                <div key={i} style={{ color: l.type === "cmd" ? "var(--text)" : "var(--text-dim)" }}>
                  {l.type === "cmd" ? (
                    <span>
                      <span style={{ color: "var(--cyan)" }}>{"> "}</span>
                      {l.text}
                    </span>
                  ) : (
                    <span>{l.text}</span>
                  )}
                </div>
              ))}
              <div className="flex items-center gap-2 mt-1">
                <span style={{ color: "var(--cyan)" }}>{">"}</span>
                <input
                  id="term-input"
                  value={input}
                  disabled={busy}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      runCommand(input);
                      setInput("");
                    }
                  }}
                  className="bg-transparent outline-none flex-1 font-mono-sys text-xs disabled:opacity-40"
                  style={{ color: "var(--text)" }}
                  placeholder={busy ? "" : "type a command..."}
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
