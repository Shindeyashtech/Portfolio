"use client";
import { useEffect } from "react";
import { world } from "@/lib/world";
export default function WorldDriver() {
  useEffect(() => {
    world.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"));
      if (els.length > 1) {
        const mid = window.scrollY + window.innerHeight * 0.5;
        const cs = els.map((e) => e.getBoundingClientRect().top + window.scrollY + e.offsetHeight / 2);
        let s = 0;
        if (mid >= cs[cs.length - 1]) s = cs.length - 1;
        else if (mid > cs[0]) { const i = cs.findIndex((c, k) => mid >= c && mid < cs[k + 1]); s = i + (mid - cs[i]) / (cs[i + 1] - cs[i]); }
        world.target = s;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      world.pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      world.pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
      world.hover = true;
    };
    window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, []);
  return null;
}
