"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import SmoothScroll from "./SmoothScroll";
import WorldDriver from "./WorldDriver";
const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });
export default function World() {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 1500); return () => clearTimeout(t); }, []);
  return (
    <>
      <SmoothScroll /><WorldDriver />
      <div className="fixed inset-0 z-0" aria-hidden><Scene onReady={() => setReady(true)} /></div>
      <div className={`fixed inset-0 z-50 grid place-items-center bg-ink font-mono text-sm text-mute transition-opacity duration-300 ${ready ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        <span>loading weights…</span>
      </div>
    </>
  );
}
