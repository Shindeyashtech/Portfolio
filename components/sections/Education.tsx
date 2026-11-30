"use client";
import { education } from "@/lib/data";
import { world } from "@/lib/world";
import { Stop, Copy, Label } from "./Stop";
export default function Education() {
  return (
    <Stop i={3} id="education">
      <Copy>
        <Label>03 // education</Label>
        <h2 className="font-display text-4xl leading-tight md:text-5xl">Two degrees, stacked.</h2>
        <div className="mt-6 space-y-3">
          {education.map((e, i) => (
            <article key={e.short} tabIndex={0} className="rounded-lg border border-white/10 bg-glass/70 p-4 backdrop-blur transition-colors hover:border-cy/60 focus-visible:border-cy/60"
              onMouseEnter={() => (world.layer = i)} onMouseLeave={() => (world.layer = -1)} onFocus={() => (world.layer = i)} onBlur={() => (world.layer = -1)}>
              <h3 className="text-fg">{e.degree}</h3>
              <p className="text-sm text-mute">{e.school}</p>
              <p className="mt-2 font-mono text-xs text-cy">{e.years} · {e.grade}</p>
            </article>
          ))}
        </div>
      </Copy>
    </Stop>
  );
}
