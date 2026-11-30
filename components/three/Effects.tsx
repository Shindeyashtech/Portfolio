"use client";
import { useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { world } from "@/lib/world";
export default function Effects({ lite }: { lite: boolean }) {
  const offset = useMemo(() => new THREE.Vector2(0, 0), []);
  useFrame(() => { const v = Math.min(Math.abs(world.velocity) * 0.00025, 0.004); offset.set(v, v * 0.6); });
  if (lite) return (
    <EffectComposer multisampling={0}><Bloom intensity={0.6} luminanceThreshold={0.15} mipmapBlur /><Vignette offset={0.3} darkness={0.7} /></EffectComposer>
  );
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.7} luminanceThreshold={0.15} mipmapBlur />
      <ChromaticAberration offset={offset} blendFunction={BlendFunction.NORMAL} radialModulation={false} modulationOffset={0} />
      <Vignette offset={0.3} darkness={0.7} />
    </EffectComposer>
  );
}
