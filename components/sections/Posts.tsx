"use client";
import { useEffect, useState } from "react";
import { posts } from "@/lib/data";
import { Stop, Copy, Label } from "./Stop";
export default function Posts() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const cur = open !== null ? posts[open] : null;
  return (
    <>
      <Stop i={9} id="posts">
        <Copy>
          <Label>07 // posts</Label>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">Four posts, read on the page.</h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {posts.map((p, i) => (
              <li key={p.id}>
                <button onClick={() => setOpen(i)} className="w-full rounded-lg border border-white/10 bg-glass/70 p-4 text-left transition-colors hover:border-cy/60 focus-visible:border-cy/60">
                  <span className="font-mono text-[11px] text-cy">post {String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-2 block text-sm text-fg">{p.title || "LinkedIn post"}</span>
                </button>
              </li>
            ))}
          </ul>
        </Copy>
      </Stop>
      {cur && (
        <div role="dialog" aria-modal="true" aria-label="LinkedIn post" className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4" onClick={() => setOpen(null)}>
          <div className="relative max-h-[90svh] w-full max-w-[504px] overflow-y-auto rounded-xl bg-glass" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} className="pill absolute right-3 top-3 z-10 bg-ink">close</button>
            <iframe src={`https://www.linkedin.com/embed/feed/update/urn:li:${cur.urn}:${cur.id}?collapsed=1`} height="630" width="504" title={cur.title || "LinkedIn post"} className="block w-full" allowFullScreen />
          </div>
        </div>
      )}
    </>
  );
}
