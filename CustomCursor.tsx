"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouch] = useState(() => {
    if (typeof window === "undefined") return false;
    return "ontouchstart" in window || navigator.maxTouchPoints > 0;
  });

  useEffect(() => {
    if (isTouch) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const glow = { x: mouse.x, y: mouse.y };

    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }
      const target = e.target as HTMLElement | null;
      const clickable = target?.closest("button, a, [role='button'], input, select, textarea, [data-cursor]");
      setIsHovering(Boolean(clickable));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });

    let rafId: number;
    const animate = () => {
      glow.x += (mouse.x - glow.x) * 0.12;
      glow.y += (mouse.y - glow.y) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glow.x}px, ${glow.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafId);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full will-change-transform"
        style={{
          width: 6,
          height: 6,
          background: "var(--cyan)",
          boxShadow: "0 0 10px var(--cyan)",
          transform: "translate3d(-100px,-100px,0) translate(-50%,-50%)",
        }}
      />
      <div
        ref={glowRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border will-change-transform transition-[width,height,background-color] duration-200 ease-out"
        style={{
          width: isHovering ? 56 : 30,
          height: isHovering ? 56 : 30,
          borderColor: isHovering ? "rgba(0,229,255,0.7)" : "rgba(0,229,255,0.25)",
          background: isHovering ? "rgba(0,229,255,0.08)" : "transparent",
          transform: "translate3d(-100px,-100px,0) translate(-50%,-50%)",
        }}
      />
    </>
  );
}
