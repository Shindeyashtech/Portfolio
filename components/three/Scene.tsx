"use client";
import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { world } from "@/lib/world";
import Anchor from "./Near";
import CameraRig from "./CameraRig";
import Effects from "./Effects";
import Atmosphere from "./Atmosphere";
import NeuralCore from "./scenes/NeuralCore";
import EmbeddingCloud from "./scenes/EmbeddingCloud";
import Experience from "./scenes/Experience";
import Education from "./scenes/Education";
import SkillRings from "./scenes/SkillRings";
import ProjectCloud from "./scenes/ProjectCloud";
import ResearchGrid from "./scenes/ResearchGrid";
import PostsDeck from "./scenes/PostsDeck";
import ContactLoop from "./scenes/ContactLoop";
export default function Scene({ onReady }: { onReady: () => void }) {
  const [q, setQ] = useState(1);
  const [dpr, setDpr] = useState(1.25);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const set = () => { world.mobile = mq.matches; setMobile(mq.matches); setDpr(mq.matches ? 1.5 : 1.75); };
    set(); mq.addEventListener("change", set); return () => mq.removeEventListener("change", set);
  }, []);
  return (
    <Canvas dpr={[1, dpr]} camera={{ fov: 45, position: [0, 0.3, 9], near: 0.1, far: 200 }} gl={{ antialias: false, powerPreference: "high-performance" }} onCreated={onReady}>
      <color attach="background" args={["#05070d"]} />
      <fog attach="fog" args={["#05070d", 14, 50]} />
      <ambientLight intensity={0.4} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2} color="#38e1ff" position={[0, 5, -5]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1} color="#e6ecf5" position={[-6, 1, 4]} scale={[4, 4, 1]} />
      </Environment>
      <PerformanceMonitor onDecline={() => { world.quality = 0; setQ(0); setDpr(1); }} />
      <CameraRig />
      <Atmosphere />
      <Anchor index={0}><NeuralCore /></Anchor>
      <Anchor index={1}><EmbeddingCloud /></Anchor>
      <Anchor index={2}><Experience /></Anchor>
      <Anchor index={3}><Education /></Anchor>
      <Anchor index={4}><SkillRings /></Anchor>
      <ProjectCloud />
      <Anchor index={8}><ResearchGrid /></Anchor>
      <Anchor index={9}><PostsDeck /></Anchor>
      <Anchor index={10}><ContactLoop /></Anchor>
      <Effects lite={mobile || q === 0} />
    </Canvas>
  );
}
