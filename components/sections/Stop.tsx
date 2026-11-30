import type { ReactNode } from "react";
export function Stop({ i, id, children }: { i: number; id: string; children: ReactNode }) {
  return <section id={id} data-stop={i} className="stop"><div className="stage" aria-hidden />{children}</section>;
}
export function Copy({ children }: { children: ReactNode }) { return <div className="copy">{children}</div>; }
export function Label({ children }: { children: ReactNode }) { return <p className="mb-4 font-mono text-xs text-cy">{children}</p>; }
