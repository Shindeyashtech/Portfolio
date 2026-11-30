"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { world } from "@/lib/world";
import Label3D from "../Label3D";
const P: [number, number, number][] = [[-2.2, 1.2, 0], [2.2, 1.2, 0], [0, -1.6, 0]];
const NAMES = ["prompt", "tools", "answer"];
export default function ContactLoop() {
  const pulse = useRef<THREE.Mesh>(null), g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * (world.reduced ? 0.15 : 0.4)) % 3;
    const seg = Math.floor(t), f = t - seg, a = P[seg], b = P[(seg + 1) % 3];
    if (pulse.current) pulse.current.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 0);
    if (g.current) g.current.rotation.y = Math.sin(clock.elapsedTime * 0.2) * 0.2;
  });
  return (
    <group ref={g}>
      <Line points={[P[0], P[1], P[2], P[0]]} color="#38e1ff" lineWidth={1} transparent opacity={0.5} />
      {P.map((p, i) => (
        <group key={NAMES[i]} position={p}>
          <mesh><sphereGeometry args={[0.14, 16, 16]} /><meshBasicMaterial color="#e6ecf5" toneMapped={false} /></mesh>
          <Label3D text={NAMES[i]} position={[0, 0.45, 0]} color="#7d8aa3" width={1.2} />
        </group>
      ))}
      <mesh ref={pulse}><sphereGeometry args={[0.1, 16, 16]} /><meshBasicMaterial color="#aef6ff" toneMapped={false} /></mesh>
    </group>
  );
}
