import type { ReactNode } from "react";

export function Spec({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className="spec">
      <h2>{name}</h2>
      <div className="stack">{children}</div>
    </section>
  );
}
