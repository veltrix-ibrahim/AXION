"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Core({ hovered }: { hovered: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const [particlePositions] = useState(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.3 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  });

  useFrame((state, delta) => {
    const speed = hovered ? 2.2 : 1;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25 * speed;
      coreRef.current.rotation.x += delta * 0.08 * speed;
    }
    if (ring1.current) ring1.current.rotation.z += delta * 0.4 * speed;
    if (ring2.current) ring2.current.rotation.x += delta * 0.3 * speed;
    if (ring2.current) ring2.current.rotation.y += delta * 0.2 * speed;
    if (ring3.current) ring3.current.rotation.y -= delta * 0.35 * speed;
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.05 * speed;
  });

  return (
    <group scale={hovered ? 1.08 : 1}>
      {/* Core wireframe icosahedron */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshBasicMaterial color="#00e5ff" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshBasicMaterial color="#386bff" transparent opacity={0.05} />
      </mesh>

      {/* Orbiting rings */}
      <mesh ref={ring1} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.9, 0.006, 8, 100]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 2.2, Math.PI / 4, 0]}>
        <torusGeometry args={[2.15, 0.005, 8, 100]} />
        <meshBasicMaterial color="#386bff" transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring3} rotation={[0, 0, Math.PI / 5]}>
        <torusGeometry args={[1.6, 0.004, 8, 100]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.3} />
      </mesh>

      {/* Orbiting particle shell */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#00e5ff" size={0.02} transparent opacity={0.8} sizeAttenuation />
      </points>
    </group>
  );
}

export default function CyberCore() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative w-full h-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="core"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.6]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <Core hovered={hovered} />
        </Suspense>
      </Canvas>
      {hovered && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="font-mono-sys text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded"
            style={{ background: "rgba(0,229,255,0.08)", border: "1px solid var(--line-strong)", color: "var(--cyan)" }}>
            AI DEFENSE CORE — ACTIVE
          </div>
        </div>
      )}
    </div>
  );
}
