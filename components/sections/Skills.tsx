import { skills } from "@/lib/data";
import { Stop, Copy, Label } from "./Stop";
export default function Skills() {
  return (
    <Stop i={4} id="skills">
      <Copy>
        <Label>04 // skills</Label>
        <h2 className="font-display text-4xl leading-tight md:text-5xl">Tools I use, and how often.</h2>
        <p className="mt-4 text-sm text-mute">daily = used in recent projects. familiar = used, and I can work with it with docs open.</p>
        {skills.map((g) => (
          <div key={g.group} className="mt-6">
            <h3 className="font-mono text-xs text-mute">{g.group}</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s.n} className={`rounded border px-2.5 py-1 text-sm ${s.l === "daily" ? "border-cy/50 text-fg" : "border-white/10 text-mute"}`}>
                  {s.n}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Copy>
    </Stop>
  );
}
