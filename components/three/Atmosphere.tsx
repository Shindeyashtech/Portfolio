"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { mulberry32 } from "@/lib/util";
export default function Atmosphere() {
  const g = useRef<Group>(null);
  const pos = useMemo(() => { const r = mulberry32(3); const a = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) { a[i * 3] = (r() - 0.5) * 40; a[i * 3 + 1] = (r() - 0.5) * 20; a[i * 3 + 2] = 12 - r() * 60; } return a; }, []);
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * 0.004; });
  return (
    <group ref={g}>
      <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry><pointsMaterial size={0.035} color="#7d8aa3" transparent opacity={0.6} sizeAttenuation depthWrite={false} /></points>
      <gridHelper args={[300, 100, "#0e3040", "#0a1624"]} position={[0, -4.5, -60]} />
    </group>
  );
}
