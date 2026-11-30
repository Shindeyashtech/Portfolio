"use client";
import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { STOPS, world, type Stop } from "@/lib/world";
const sm = (t: number) => t * t * (3 - 2 * t);
export default function CameraRig() {
  const { camera, size } = useThree();
  const p = useRef(new THREE.Vector3()), l = useRef(new THREE.Vector3());
  const pa = useRef(new THREE.Vector3()), la = useRef(new THREE.Vector3()), pb = useRef(new THREE.Vector3()), lb = useRef(new THREE.Vector3());
  useFrame((_, dt) => {
    world.s += (world.target - world.s) * (1 - Math.exp(-dt * (world.reduced ? 3 : 5)));
    world.velocity *= Math.exp(-dt * 6);
    const fov = (camera as THREE.PerspectiveCamera).fov;
    const aspect = size.width / size.height;
    const fill = (st: Stop, pv: THREE.Vector3, lv: THREE.Vector3) => {
      if (world.mobile) {
        const dist = st.r / Math.tan((fov * Math.PI) / 360) / Math.min(1, aspect);
        pv.set(0, 0.3, st.z + dist); lv.set(0, 0, st.z);
      } else { pv.set(...st.pos); lv.set(...st.look); }
    };
    const i = Math.min(STOPS.length - 2, Math.max(0, Math.floor(world.s)));
    const f = sm(Math.min(1, Math.max(0, world.s - i)));
    fill(STOPS[i], pa.current, la.current); fill(STOPS[i + 1], pb.current, lb.current);
    p.current.lerpVectors(pa.current, pb.current, f); l.current.lerpVectors(la.current, lb.current, f);
    camera.position.set(p.current.x + world.pointer.x * 0.35, p.current.y - world.pointer.y * 0.25, p.current.z);
    camera.lookAt(l.current);
  });
  return null;
}
