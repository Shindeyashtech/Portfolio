"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { world } from "@/lib/world";
const COLS = 14, ROWS = 9, N = COLS * ROWS;
export default function ResearchGrid() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const seed = useMemo(() => Float32Array.from({ length: N }, (_, i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1), []);
  const cyan = useMemo(() => new THREE.Color("#38e1ff"), []);
  const dim = useMemo(() => new THREE.Color("#0b1020"), []);
  const c = useMemo(() => new THREE.Color(), []);
  const m = useMemo(() => new THREE.Matrix4(), []);
  useLayoutEffect(() => {
    const mesh = ref.current; if (!mesh) return;
    let k = 0;
    for (let r = 0; r < ROWS; r++) for (let col = 0; col < COLS; col++) {
      m.makeTranslation((col - COLS / 2 + 0.5) * 0.42, (ROWS / 2 - r - 0.5) * 0.42, 0);
      mesh.setMatrixAt(k++, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [m]);
  useFrame(({ clock }) => {
    const mesh = ref.current; if (!mesh) return;
    const t = clock.elapsedTime * (world.reduced ? 0.2 : 1);
    for (let i = 0; i < N; i++) {
      const v = 0.5 + 0.5 * Math.sin(t * 1.3 + i * 0.37 + seed[i] * 6);
      c.copy(dim).lerp(cyan, v * v * (0.4 + 0.6 * seed[i]));
      mesh.setColorAt(i, c);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]}>
      <planeGeometry args={[0.36, 0.36]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}
