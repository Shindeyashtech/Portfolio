"use client";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import ScrambleText from "@/components/system/ScrambleText";
import { Stop, Copy, Label } from "./Stop";
export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2800); return () => clearInterval(id); }, []);
  return (
    <Stop i={0} id="top">
      <Copy>
        <Label>00 // init</Label>
        <h1 className="font-display text-6xl leading-[0.95] md:text-8xl"><ScrambleText text={profile.name} /></h1>
        <p className="mt-5 font-mono text-sm text-cy">&gt; <ScrambleText text={profile.roles[i]} /></p>
        <p className="mt-5 max-w-md text-base leading-relaxed text-mute">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="pill" href={`mailto:${profile.email}`}>email</a>
          <a className="pill" href={profile.github} target="_blank" rel="noreferrer">github</a>
          <a className="pill" href={profile.linkedin} target="_blank" rel="noreferrer">linkedin</a>
          {profile.resume && <a className="pill" href={profile.resume}>resume</a>}
        </div>
      </Copy>
    </Stop>
  );
}
