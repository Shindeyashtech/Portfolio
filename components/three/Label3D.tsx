"use client";
import { useMemo } from "react";
import { textTexture } from "@/lib/util";
export default function Label3D({ text, position, color = "#38e1ff", width = 1.6 }: { text: string; position: [number, number, number]; color?: string; width?: number }) {
  const map = useMemo(() => textTexture(text, color), [text, color]);
  return <sprite position={position} scale={[width, width / 4, 1]}><spriteMaterial map={map} transparent depthWrite={false} /></sprite>;
}
