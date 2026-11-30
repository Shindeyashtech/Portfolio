"use client";
import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { STOPS, world } from "@/lib/world";
export default function Anchor({ index, children, range = 1.3 }: { index: number; children: ReactNode; range?: number }) {
  const ref = useRef<Group>(null);
  const st = STOPS[index];
  useFrame(() => {
    const g = ref.current; if (!g) return;
    g.visible = Math.abs(world.s - index) < range;
    g.position.set(world.mobile ? 0 : st.ax, 0, st.z);
  });
  return <group ref={ref}>{children}</group>;
}
