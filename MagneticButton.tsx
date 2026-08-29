"use client";

import { useRef } from "react";

export default function MagneticButton({
  children,
  className,
  onClick,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
  }
  function handleLeave() {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  }

  const inner = (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{ transition: "transform .35s cubic-bezier(.22,1,.36,1)" }}
      onClick={onClick}
      data-cursor="magnetic"
    >
      {children}
    </div>
  );

  if (href) return <a href={href}>{inner}</a>;
  return inner;
}
