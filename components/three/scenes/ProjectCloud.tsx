"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { glyphPoints } from "@/lib/util";
import { world } from "@/lib/world";
const N = 2600;
const TEXTS = ["SALES.AI", "FACE", "TURF"];
const STAGGER = 0.35;
const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
export default function ProjectCloud() {
  const attr = useRef<THREE.BufferAttribute>(null), g = useRef<THREE.Group>(null);
  const targets = useMemo(() => TEXTS.map((t, i) => glyphPoints(t, N, 11 + i)), []);
  const pos = useMemo(() => Float32Array.from(targets[0]), [targets]);
  const delay = useMemo(() => Float32Array.from({ length: N }, (_, i) => ((i * 2654435761) % 1000) / 1000 * STAGGER), []);
  useFrame(({ clock }) => {
    const t = Math.min(2, Math.max(0, world.s - 5));
    const i = Math.min(1, Math.floor(t)), sf = smooth(t - i);
    const A = targets[i], B = targets[i + 1], tt = clock.elapsedTime * (world.reduced ? 0.2 : 1);
    for (let k = 0; k < N; k++) {
      const p = Math.min(1, Math.max(0, (sf - delay[k]) / (1 - STAGGER)));
      const arc = Math.sin(p * Math.PI) * 1.2, wob = Math.sin(tt + k) * 0.02;
      for (let d = 0; d < 3; d++) {
        const j = k * 3 + d;
        pos[j] = A[j] + (B[j] - A[j]) * p + (d === 2 ? arc : 0) + wob;
      }
    }
    if (attr.current) attr.current.needsUpdate = true;
    if (g.current) {
      g.current.position.set(world.mobile ? 0 : 3.2, world.mobile ? -0.4 : 0, -130 - 26 * t);
    }
  });
  return (
    <group ref={g}>
      <points>
        <bufferGeometry><bufferAttribute ref={attr} attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
        <pointsMaterial size={0.035} color="#38e1ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation toneMapped={false} />
      </points>
    </group>
  );
}
