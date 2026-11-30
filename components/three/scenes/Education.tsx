"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { world } from "@/lib/world";
import Label3D from "../Label3D";
const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const LAYERS = [{ t: "FROM school", o: 0.1 }, { t: "RUN bca", o: 0.2 }, { t: "RUN mca", o: 0.3 }];
export default function Education() {
  const refs = useRef<(THREE.Group | null)[]>([]), beam = useRef<THREE.Mesh>(null), cap = useRef<THREE.Group>(null);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.2, 0.14, 2.2)), []);
  useFrame(({ clock }) => {
    const settle = smooth((1 - Math.abs(world.s - 3)) * 1.4), gap = 0.4 + 1.1 * settle, t = clock.elapsedTime * (world.reduced ? 0.2 : 1);
    refs.current.forEach((g, i) => {
      if (!g) return; const hov = world.layer === 2 - i + 0 && world.layer >= 0 ? 0.9 : 0; // layer index 0 = mca (top)
      g.position.y = (i - 1) * gap - 0.2; g.position.x += (hov - g.position.x) * 0.12;
    });
    if (beam.current) beam.current.position.y = -1 + ((t * 0.4) % 1) * (gap * 2 + 1);
    if (cap.current) { cap.current.position.y = gap + 0.45; cap.current.rotation.y = t * 0.4; }
  });
  return (
    <group rotation={[0.25, -0.5, 0]}>
      {LAYERS.map((l, i) => (
        <group key={l.t} ref={(el) => { refs.current[i] = el; }}>
          <mesh><boxGeometry args={[3.2, 0.14, 2.2]} /><meshPhysicalMaterial color="#38e1ff" transparent opacity={l.o} roughness={0.15} /></mesh>
          <lineSegments><primitive object={edges} attach="geometry" /><lineBasicMaterial color="#38e1ff" transparent opacity={0.6} /></lineSegments>
          <Label3D text={l.t} position={[-2.2, 0.05, 1.3]} color="#7d8aa3" width={1.5} />
        </group>
      ))}
      <mesh ref={beam}><boxGeometry args={[3.4, 0.015, 2.4]} /><meshBasicMaterial color="#aef6ff" transparent opacity={0.6} toneMapped={false} /></mesh>
      <group ref={cap}>
        <mesh position={[0, 0.12, 0]}><boxGeometry args={[1.1, 0.05, 1.1]} /><meshStandardMaterial color="#e6ecf5" metalness={0.4} roughness={0.3} /></mesh>
        <mesh position={[0, -0.05, 0]}><cylinderGeometry args={[0.35, 0.4, 0.25, 24]} /><meshStandardMaterial color="#0b1020" metalness={0.4} roughness={0.4} /></mesh>
      </group>
    </group>
  );
}
