import { projects } from "@/lib/data";
import { Stop, Copy, Label } from "./Stop";
export default function Projects() {
  return (
    <>
      {projects.map((p, k) => (
        <Stop key={p.id} i={5 + k} id={k === 0 ? "projects" : `project-${p.id}`}>
          <Copy>
            <Label>{`05 // project ${k + 1}/${projects.length}`}</Label>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">{p.name}</h2>
            <p className="mt-2 text-fg">{p.tagline}</p>
            <p className="mt-4 leading-relaxed text-mute">{p.description}</p>
            {p.team.length > 0 && <p className="mt-3 font-mono text-xs text-mute">built with {p.team.join(", ")}</p>}
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tools.map((t) => <span key={t} className="rounded border border-cy/30 px-2 py-0.5 font-mono text-[11px] text-cy">{t}</span>)}
            </div>
            <div className="mt-6 flex gap-3">
              <a className="pill" href={p.repo} target="_blank" rel="noreferrer">repo</a>
              {p.live && <a className="pill" href={p.live} target="_blank" rel="noreferrer">live</a>}
            </div>
          </Copy>
        </Stop>
      ))}
    </>
  );
}
