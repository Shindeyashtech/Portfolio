"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { world } from "@/lib/world";
import Label3D from "../Label3D";
const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
export default function Experience() {
  const dot = useRef<THREE.Mesh>(null), slab = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => Array.from({ length: 60 }, (_, i) => { const x = -3.2 + (i / 59) * 6.4; return new THREE.Vector3(x, 0.3 + 2.3 * Math.exp(-0.45 * (x + 3.2)) + Math.sin(i * 1.7) * 0.05 * Math.exp(-0.3 * (x + 3.2)), 0); }), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 1.3, 0.6)), []);
  useFrame(({ clock }) => {
    const p = smooth(1 - Math.abs(world.s - 2)), i = Math.min(59, Math.floor(p * 59));
    if (dot.current) dot.current.position.copy(curve[i]);
    if (slab.current) slab.current.scale.y = 0.2 + 0.8 * p + Math.sin(clock.elapsedTime) * (world.reduced ? 0 : 0.01);
  });
  return (
    <group position={[0, 0, 0]}>
      <Line points={[[-3.6, -1.6, 0], [3.6, -1.6, 0]]} color="#7d8aa3" lineWidth={1} />
      <Line points={curve} color="#38e1ff" lineWidth={2} />
      <mesh ref={dot}><sphereGeometry args={[0.1, 16, 16]} /><meshBasicMaterial color="#aef6ff" toneMapped={false} /></mesh>
      <group position={[1.4, -1.6, 0]}>
        <mesh ref={slab} position={[0, 0.65, 0]}><boxGeometry args={[2, 1.3, 0.6]} /><meshPhysicalMaterial color="#38e1ff" transparent opacity={0.22} roughness={0.15} metalness={0.1} /></mesh>
        <lineSegments position={[0, 0.65, 0]}><primitive object={edges} attach="geometry" /><lineBasicMaterial color="#38e1ff" /></lineSegments>
      </group>
      <Label3D text="jan 2026" position={[0.3, -2.05, 0]} color="#7d8aa3" width={1.3} />
      <Label3D text="jul 2026" position={[2.5, -2.05, 0]} color="#7d8aa3" width={1.3} />
      <Label3D text="loss" position={[-3.1, 2.9, 0]} color="#7d8aa3" width={1} />
    </group>
  );
}
