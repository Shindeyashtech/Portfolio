import * as THREE from "three";
export function mulberry32(a: number) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function textTexture(text: string, color = "#38e1ff") {
  const c = document.createElement("canvas"); c.width = 512; c.height = 128;
  const g = c.getContext("2d")!; g.font = "56px 'Space Mono', monospace"; g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 256, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function tileTexture(label: string, svg?: string) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 256;
  const g = c.getContext("2d")!;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (svg) {
    g.fillStyle = "#e6ecf5"; g.fillRect(0, 0, 256, 256); t.needsUpdate = true;
    const img = new Image();
    img.onload = () => { g.fillStyle = "#e6ecf5"; g.fillRect(0, 0, 256, 256); g.drawImage(img, 40, 40, 176, 176); t.needsUpdate = true; };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  } else {
    g.fillStyle = "#0b1020"; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "#38e1ff"; g.lineWidth = 3; g.strokeRect(6, 6, 244, 244);
    g.fillStyle = "#38e1ff"; g.font = "600 30px 'Space Mono', monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(label, 128, 128);
    t.needsUpdate = true;
  }
  return t;
}

export function glyphPoints(text: string, n: number, seed: number) {
  const W = 512, H = 256;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.font = "700 150px 'Space Grotesk', sans-serif";
  const w = g.measureText(text).width;
  const size = Math.min(150, (150 * 440) / Math.max(w, 1));
  g.font = `700 ${size}px 'Space Grotesk', sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.fillText(text, W / 2, H / 2);
  const d = g.getImageData(0, 0, W, H).data;
  const px: number[] = [];
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 128) px.push(x, y);
  const r = mulberry32(seed), out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = Math.floor(r() * (px.length / 2)) * 2;
    out[i * 3] = (px[k] / W - 0.5) * 7.5;
    out[i * 3 + 1] = -(px[k + 1] / H - 0.5) * 3.75;
    out[i * 3 + 2] = (r() - 0.5) * 0.4;
  }
  return out;
}
