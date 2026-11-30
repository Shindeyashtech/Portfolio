"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { mulberry32 } from "@/lib/util";
import { world } from "@/lib/world";
const LAYERS = [5, 8, 9, 8, 4];
const P = 48;
export default function NeuralCore() {
  const group = useRef<THREE.Group>(null), inst = useRef<THREE.InstancedMesh>(null), pts = useRef<THREE.BufferAttribute>(null);
  const { nodes, edges, lines } = useMemo(() => {
    const r = mulberry32(7); const nodes: THREE.Vector3[] = []; const starts: number[] = []; const edges: [number, number][] = [];
    LAYERS.forEach((n, l) => {
      starts.push(nodes.length);
      for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + r() * 0.3, rad = 0.5 + (n / 9) * 1.3; nodes.push(new THREE.Vector3((l - (LAYERS.length - 1) / 2) * 1.35, Math.sin(a) * rad, Math.cos(a) * rad)); }
    });
    LAYERS.slice(0, -1).forEach((n, l) => { for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) edges.push([starts[l] + k, starts[l + 1] + Math.floor(r() * LAYERS[l + 1])]); });
    const lines = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => { nodes[a].toArray(lines, i * 6); nodes[b].toArray(lines, i * 6 + 3); });
    return { nodes, edges, lines };
  }, []);
  const pulses = useMemo(() => { const r = mulberry32(11); return Array.from({ length: P }, () => ({ e: Math.floor(r() * edges.length), t: r(), v: 0.25 + r() * 0.4 })); }, [edges]);
  const pArr = useMemo(() => new Float32Array(P * 3), []);
  useLayoutEffect(() => { const m = new THREE.Matrix4(); nodes.forEach((n, i) => { m.setPosition(n); inst.current?.setMatrixAt(i, m); }); if (inst.current) inst.current.instanceMatrix.needsUpdate = true; }, [nodes]);
  useFrame((_, dt) => {
    const k = world.reduced ? 0.3 : 1;
    if (group.current) { group.current.rotation.y += dt * 0.15 * k; group.current.rotation.x = world.pointer.y * 0.08; }
    pulses.forEach((p, i) => {
      p.t += dt * p.v * k; if (p.t > 1) { p.t = 0; p.e = Math.floor(Math.random() * edges.length); }
      const [a, b] = edges[p.e]; new THREE.Vector3().lerpVectors(nodes[a], nodes[b], p.t).toArray(pArr, i * 3);
    });
    if (pts.current) pts.current.needsUpdate = true;
  });
  return (
    <group ref={group}>
      <instancedMesh ref={inst} args={[undefined, undefined, nodes.length]}><sphereGeometry args={[0.09, 12, 12]} /><meshBasicMaterial color="#38e1ff" toneMapped={false} /></instancedMesh>
      <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry><lineBasicMaterial color="#38e1ff" transparent opacity={0.22} /></lineSegments>
      <points><bufferGeometry><bufferAttribute ref={pts} attach="attributes-position" args={[pArr, 3]} /></bufferGeometry><pointsMaterial size={0.11} color="#aef6ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation toneMapped={false} /></points>
      <mesh scale={3}><icosahedronGeometry args={[1, 1]} /><meshBasicMaterial wireframe color="#38e1ff" transparent opacity={0.1} /></mesh>
      <mesh rotation={[1.2, 0, 0.3]}><torusGeometry args={[3.4, 0.006, 8, 160]} /><meshBasicMaterial color="#e6ecf5" transparent opacity={0.35} /></mesh>
    </group>
  );
}
