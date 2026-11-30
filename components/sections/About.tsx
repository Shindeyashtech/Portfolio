import { about, stats } from "@/lib/data";
import { Stop, Copy, Label } from "./Stop";
export default function About() {
  return (
    <Stop i={1} id="about">
      <Copy>
        <Label>01 // about</Label>
        <h2 className="font-display text-4xl leading-tight md:text-5xl">Web apps with a model behind them.</h2>
        {about.map((p) => <p key={p} className="mt-4 leading-relaxed text-mute">{p}</p>)}
        <dl className="mt-8 grid grid-cols-4 gap-3 font-mono">
          {stats.map((s) => <div key={s.l}><dt className="text-2xl text-fg">{s.v}</dt><dd className="mt-1 text-[11px] leading-tight text-mute">{s.l}</dd></div>)}
        </dl>
      </Copy>
    </Stop>
  );
}
