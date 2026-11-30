"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { mulberry32, textTexture } from "@/lib/util";
import { world } from "@/lib/world";
const N = 900;
const C = [{ c: [-1.7, 0.8, 0], col: "#38e1ff", name: "python" }, { c: [1.5, 1, -0.6], col: "#e6ecf5", name: "web" }, { c: [0, -1.5, 0.5], col: "#7aa7ff", name: "ai" }];
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export default function EmbeddingCloud() {
  const attr = useRef<THREE.BufferAttribute>(null), g = useRef<THREE.Group>(null);
  const { start, target, color, pos } = useMemo(() => {
    const r = mulberry32(5), gauss = () => (r() + r() + r() - 1.5) * 0.9;
    const start = new Float32Array(N * 3), target = new Float32Array(N * 3), color = new Float32Array(N * 3), pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const k = C[i % 3]; const col = new THREE.Color(k.col);
      for (let d = 0; d < 3; d++) { start[i * 3 + d] = (r() - 0.5) * 8; target[i * 3 + d] = k.c[d] + gauss() * 0.6; }
      col.toArray(color, i * 3);
    }
    pos.set(start); return { start, target, color, pos };
  }, []);
  const labels = useMemo(() => C.map((k) => textTexture(k.name, k.col)), []);
  useFrame(({ clock }) => {
    const s = smooth(0.1, 0.9, 1 - Math.abs(world.s - 1)), t = clock.elapsedTime * (world.reduced ? 0.2 : 1);
    for (let i = 0; i < N; i++) for (let d = 0; d < 3; d++) { const j = i * 3 + d; pos[j] = start[j] + (target[j] - start[j]) * s + Math.sin(t + i) * 0.03; }
    if (attr.current) attr.current.needsUpdate = true;
    if (g.current) g.current.rotation.y = Math.sin(t * 0.2) * 0.25;
  });
  return (
    <group ref={g}>
      <points><bufferGeometry><bufferAttribute ref={attr} attach="attributes-position" args={[pos, 3]} /><bufferAttribute attach="attributes-color" args={[color, 3]} /></bufferGeometry><pointsMaterial size={0.07} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation toneMapped={false} /></points>
      {C.map((k, i) => <sprite key={k.name} position={[k.c[0], k.c[1] + 1.1, k.c[2]]} scale={[1.6, 0.4, 1]}><spriteMaterial map={labels[i]} transparent depthWrite={false} /></sprite>)}
    </group>
  );
}
