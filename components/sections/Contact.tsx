"use client";
import { useState, type FormEvent } from "react";
import { profile, contactFormUrl } from "@/lib/data";
import { Stop, Copy, Label } from "./Stop";
type Status = "idle" | "sending" | "sent" | "error";
const field = "mt-1 w-full rounded border border-white/10 bg-glass px-3 py-2 text-fg outline-none focus-visible:border-cy";
export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    if (String(data.get("website") ?? "")) return; // honeypot: bots fill hidden fields
    setStatus("sending");
    try {
      if (contactFormUrl) {
        const r = await fetch(contactFormUrl, { method: "POST", headers: { Accept: "application/json" }, body: data });
        if (!r.ok) throw new Error(String(r.status));
      } else {
        await new Promise((r) => setTimeout(r, 600));
      }
      setStatus("sent"); form.reset();
    } catch {
      setStatus("error");
    }
  }
  return (
    <Stop i={10} id="contact">
      <Copy>
        <Label>08 // contact</Label>
        <h2 className="font-display text-4xl leading-tight md:text-5xl">Let&apos;s talk.</h2>
        <p className="mt-4 text-mute">Open to full-time roles, internships and AI/ML projects.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm text-mute">Name<input name="name" required autoComplete="name" className={field} /></label>
          <label className="block text-sm text-mute">Email<input type="email" name="email" required autoComplete="email" className={field} /></label>
          <label className="block text-sm text-mute">Message<textarea name="message" required rows={4} className={field} /></label>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <button type="submit" disabled={status === "sending"} className="pill">{status === "sending" ? "sending…" : "send message"}</button>
          <p role="status" className="min-h-[1.25rem] text-sm">
            {status === "sent" && <span className="text-ok">Thanks, I&apos;ll get back to you soon.</span>}
            {status === "error" && <span className="text-mute">Something went wrong. Email me directly at {profile.email}.</span>}
            {status === "idle" && !contactFormUrl && <span className="text-mute">The form isn&apos;t connected yet, so sending only simulates it. Use the email link below.</span>}
          </p>
        </form>
        <ul className="mt-8 space-y-2 font-mono text-sm">
          <li><a className="text-cy hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a className="text-cy hover:underline" href={profile.github} target="_blank" rel="noreferrer">github.com/Shindeyashtech</a></li>
          <li><a className="text-cy hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/yashshinde-tech</a></li>
        </ul>
        <p className="mt-10 font-mono text-[11px] text-mute">© {new Date().getFullYear()} Yash Shinde · Nashik, India</p>
      </Copy>
    </Stop>
  );
}
