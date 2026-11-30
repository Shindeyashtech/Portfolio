"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { posts } from "@/lib/data";
import { tileTexture } from "@/lib/util";
import { world } from "@/lib/world";
export default function PostsDeck() {
  const g = useRef<THREE.Group>(null);
  const maps = useMemo(() => posts.map((_, i) => tileTexture(`POST ${String(i + 1).padStart(2, "0")}`)), []);
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * (world.reduced ? 0.05 : 0.12); });
  return (
    <group ref={g}>
      {maps.map((map, i) => {
        const a = (i / maps.length) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6]} rotation={[0, Math.PI / 2 - a, 0]}>
            <planeGeometry args={[1.6, 1.6]} />
            <meshBasicMaterial map={map} side={THREE.DoubleSide} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
}
