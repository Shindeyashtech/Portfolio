import { experience } from "@/lib/data";
import { Stop, Copy, Label } from "./Stop";
export default function Experience() {
  return (
    <Stop i={2} id="experience">
      <Copy>
        <Label>02 // experience</Label>
        {experience.map((e) => (
          <article key={e.company}>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">{e.title}</h2>
            <p className="mt-2 text-fg">{e.company}</p>
            <p className="font-mono text-xs text-mute">{e.dates} · {e.where}</p>
            <ul className="mt-5 space-y-2 leading-relaxed text-mute">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] text-cy">{e.tools.map((t) => <span key={t} className="rounded border border-cy/30 px-2 py-0.5">{t}</span>)}</p>
          </article>
        ))}
      </Copy>
    </Stop>
  );
}
