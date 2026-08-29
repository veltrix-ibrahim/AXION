# AXION — Defend the Digital Future

An ultra-premium, cinematic cybersecurity company website built with Next.js 16 (App Router),
TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## What's included

- **Cinematic boot loader** — terminal-style boot sequence (INITIALIZING SECURITY PROTOCOL →
  SYSTEM STATUS: SECURE), skippable via button or Escape key
- **Custom cursor** — glowing cyan dot + magnetic follower ring
- **Hero** ("DEFEND THE DIGITAL FUTURE.") — canvas particle field that reacts to the cursor,
  connecting lines, plus a live 3D rotating "AI Defense Core" (React Three Fiber: wireframe
  icosahedron, orbiting rings, particle shell)
- **Threat Intelligence** — click any threat (Malware, Phishing, Ransomware, Zero-Day, Botnet,
  Data Breach) to see a simulated analyze → neutralize sequence. Clearly labeled DEMO/SIMULATION.
- **Live Cyber Grid** — animated abstract global network map + counting stats
- **Services** — 6 expandable animated panels (AI Threat Detection, Incident Response, Cloud
  Security, Application Security, Penetration Testing, Security Monitoring)
- **"The Attack"** — interactive 6-stage scroll story (Threat Detected → System Secured)
- **Security Architecture** — 7-layer stack (User → Identity → ... → AI Defense Core) with
  hover-reveal detail
- **Terminal** — a real interactive simulated terminal. Try `help`, `scan`, `status`, `threats`,
  `clear`. No real system commands are ever executed.
- **Dashboard** — animated security metrics and progress bars, labeled "Demo Data"
- **About** — evolution timeline (Traditional Security → Cloud Security → AI Security →
  Autonomous Defense)
- **Contact ("Secure Channel")** — a cinematic simulated encryption sequence on submit, clearly
  separated from actual message delivery (see below)
- **Footer** with animated grid backdrop and status indicator

## Contact form — connecting real email delivery

The "Establish Secure Connection" form is wired to EmailJS but needs your own free account to
actually deliver mail (without it, it falls back to opening the visitor's own mail app):

1. Create an account at https://www.emailjs.com
2. Add an Email Service (e.g. connect Gmail) → copy its Service ID
3. Create an Email Template with variables: `from_name`, `from_email`, `company`, `message`,
   `to_email` → copy its Template ID
4. Go to Account → General → copy your Public Key
5. Fill in `.env.example`, then rename it to `.env.local`

Note: the on-screen "encryption sequence" shown during submission is a cinematic visual effect
for demonstration, clearly labeled as simulated — it is separate from whether the message is
actually delivered (which depends on EmailJS being configured as above).

## Structure

```
app/                    Next.js App Router entry (layout, page, globals.css)
components/             All sections (Hero, ThreatIntel, LiveGrid, Services, AttackStory,
                        Architecture, Terminal, Dashboard, About, Contact, Nav, Footer, etc.)
components/three/       React Three Fiber 3D Cyber Defense Core
```

## Notes

- All threat data, network stats, and dashboard metrics are simulated/demo data, clearly
  labeled as such per the design brief — nothing here claims to be a real live security feed.
- Respects `prefers-reduced-motion` (skips the boot animation and heavy particle effects).
- 3D scene and particle counts are reduced automatically on smaller/mobile viewports.
