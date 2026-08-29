"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Loader2 } from "lucide-react";
import Reveal from "./Reveal";

// Optional: connect EmailJS to actually deliver the message to your inbox.
// See .env.example for setup instructions. Without it, the form falls back
// to opening the visitor's own mail client instead.
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const RECEIVER_EMAIL = "contact@axion.example";
const configured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

type Stage = "idle" | "encrypting" | "sending" | "done" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [stage, setStage] = useState<Stage>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setStage("encrypting");
    await new Promise((r) => setTimeout(r, 1200));
    setStage("sending");

    try {
      if (configured) {
        await emailjs.send(
          SERVICE_ID!,
          TEMPLATE_ID!,
          {
            from_name: form.name,
            from_email: form.email,
            company: form.company,
            message: form.message,
            to_email: RECEIVER_EMAIL,
          },
          { publicKey: PUBLIC_KEY! }
        );
      } else {
        const subject = encodeURIComponent(`New inquiry from ${form.name}`);
        const body = encodeURIComponent(
          `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\n${form.message}`
        );
        window.location.href = `mailto:${RECEIVER_EMAIL}?subject=${subject}&body=${body}`;
      }
      setStage("done");
    } catch (err) {
      console.error(err);
      setStage("error");
    }
  }

  return (
    <section id="contact" className="relative py-32 md:py-40">
      <div className="max-w-[720px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="eyebrow mb-4">Secure Channel</div>
          <h2 className="font-bold mb-4" style={{ fontSize: "clamp(28px,4.5vw,52px)", color: "var(--text)" }}>
            Establish a Connection.
          </h2>
          <p className="text-sm mb-12" style={{ color: "var(--text-dim)" }}>
            Tell us about your environment. A member of the team will respond directly.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass rounded-xl p-6 md:p-10 relative overflow-hidden min-h-[380px]">
            <AnimatePresence mode="wait">
              {stage === "idle" || stage === "error" ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                    <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                  </div>
                  <Field label="Company" value={form.company} onChange={(v) => setForm({ ...form, company: v })} required={false} />
                  <div>
                    <label className="font-mono-sys text-[10px] tracking-widest uppercase block mb-2" style={{ color: "var(--text-dim)" }}>
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-transparent border rounded px-4 py-3 text-sm outline-none resize-none"
                      style={{ borderColor: "var(--line-strong)", color: "var(--text)" }}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-full" data-cursor="submit">
                    Establish Secure Connection
                  </button>
                  {stage === "error" && (
                    <p className="text-xs" style={{ color: "var(--red)" }}>
                      Something went wrong. Please try again or email us directly.
                    </p>
                  )}
                  {!configured && (
                    <p className="text-[10px] font-mono-sys" style={{ color: "var(--text-dim)" }}>
                      Note: automatic delivery isn&apos;t configured yet — this opens your own mail
                      app instead. See .env.example to connect EmailJS.
                    </p>
                  )}
                </motion.form>
              ) : stage === "encrypting" || stage === "sending" ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full py-20 gap-4"
                >
                  <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--cyan)" }} />
                  <div className="font-mono-sys text-xs tracking-widest uppercase" style={{ color: "var(--text-dim)" }}>
                    {stage === "encrypting" ? "Running secure handshake sequence..." : "Transmitting message..."}
                  </div>
                  <div className="font-mono-sys text-[10px]" style={{ color: "var(--text-dim)", opacity: 0.6 }}>
                    (Visual sequence simulated for demonstration)
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full py-20 gap-4 text-center"
                >
                  <ShieldCheck className="w-12 h-12" style={{ color: "#22c55e" }} />
                  <div className="font-bold text-lg" style={{ color: "var(--text)" }}>
                    Secure Channel Established
                  </div>
                  <p className="text-sm max-w-xs" style={{ color: "var(--text-dim)" }}>
                    {configured
                      ? "Your message has been sent. We'll be in touch shortly."
                      : "Your mail app should have opened with your message pre-filled — hit send there to finish."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="font-mono-sys text-[10px] tracking-widest uppercase block mb-2" style={{ color: "var(--text-dim)" }}>
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border rounded px-4 py-3 text-sm outline-none"
        style={{ borderColor: "var(--line-strong)", color: "var(--text)" }}
      />
    </div>
  );
}
