import Hero from "@/components/Hero";
import ThreatIntel from "@/components/ThreatIntel";
import LiveGrid from "@/components/LiveGrid";
import Services from "@/components/Services";
import AttackStory from "@/components/AttackStory";
import Architecture from "@/components/Architecture";
import Terminal from "@/components/Terminal";
import Dashboard from "@/components/Dashboard";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <ThreatIntel />
      <LiveGrid />
      <Services />
      <AttackStory />
      <Architecture />
      <Terminal />
      <Dashboard />
      <About />
      <Contact />
    </main>
  );
}
