import { papers, certifications } from "@/lib/data";
import { Stop, Copy, Label } from "./Stop";
export default function Research() {
  return (
    <Stop i={8} id="research">
      <Copy>
        <Label>06 // research</Label>
        {papers.map((p) => (
          <article key={p.id}>
            <h2 className="font-display text-3xl leading-tight md:text-4xl">{p.title}</h2>
            <p className="mt-3 text-fg">{p.venue} · <span className="text-cy">{p.status}</span></p>
            <p className="font-mono text-xs text-mute">submitted {p.date} · manuscript {p.id}</p>
            <p className="mt-3 text-sm leading-relaxed text-mute">With {p.coauthors.join(", ")}. I was a co-author on the system design and implementation.</p>
          </article>
        ))}
        <h3 className="mt-8 font-mono text-xs text-mute">certifications</h3>
        <ul className="mt-2 grid grid-cols-1 gap-2 text-sm text-fg sm:grid-cols-2">
          {certifications.map((c, i) => (
            <li key={i} className="rounded border border-white/10 px-3 py-2">{c.title}{c.issuer && <span className="text-mute"> · {c.issuer}</span>}</li>
          ))}
        </ul>
      </Copy>
    </Stop>
  );
}
