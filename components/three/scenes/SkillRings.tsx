"use client";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { skills, type Skill } from "@/lib/data";
import { LOGOS } from "@/lib/logos.generated";
import { tileTexture } from "@/lib/util";
import { world } from "@/lib/world";

function Tile({ skill, angle, R }: { skill: Skill; angle: number; R: number }) {
  const map = useMemo(() => tileTexture(skill.n.split(/[ (/]/)[0].slice(0, 7), skill.logo ? LOGOS[skill.logo]?.svg : undefined), [skill]);
  return (
    <mesh position={[Math.cos(angle) * R, 0, Math.sin(angle) * R]} rotation={[0, Math.PI / 2 - angle, 0]}>
      <planeGeometry args={[0.8, 0.8]} />
      <meshBasicMaterial map={map} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}

function Ring({ items, R, tilt, spin }: { items: Skill[]; R: number; tilt: [number, number, number]; spin: RefObject<THREE.Group> }) {
  return (
    <group rotation={tilt}>
      <group ref={spin}>
        {items.map((s, i) => <Tile key={s.n} skill={s} angle={(i / items.length) * Math.PI * 2} R={R} />)}
      </group>
    </group>
  );
}

export default function SkillRings() {
  const all = useMemo(() => skills.flatMap((g) => g.items), []);
  const half = Math.ceil(all.length / 2);
  const a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const k = world.reduced ? 0.2 : 1;
    if (a.current) a.current.rotation.y += dt * 0.22 * k;
    if (b.current) b.current.rotation.y -= dt * 0.16 * k;
  });
  return (
    <group>
      <Ring items={all.slice(0, half)} R={3.2} tilt={[0.45, 0, 0]} spin={a} />
      <Ring items={all.slice(half)} R={4.3} tilt={[-0.5, 0, 0.55]} spin={b} />
    </group>
  );
}
