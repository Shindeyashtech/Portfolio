"use client";
import { useEffect, useState } from "react";
const CH = "abcdefghijklmnopqrstuvwxyz0123456789<>[]{}/#";
export default function ScrambleText({ text, className }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOut(text); return; }
    let f = 0; const total = 18;
    const id = setInterval(() => {
      f++;
      setOut(text.split("").map((c, i) => (c === " " || i < (f / total) * text.length ? c : CH[Math.floor(Math.random() * CH.length)])).join(""));
      if (f >= total) { clearInterval(id); setOut(text); }
    }, 35);
    return () => clearInterval(id);
  }, [text]);
  return <span className={className} aria-label={text}>{out}</span>;
}
