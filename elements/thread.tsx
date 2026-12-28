import { threadGeometry, type ThreadInput } from "./thread-geometry";

/**
 * Thread (el hilo): a value against its target. What goes over is hatched, so
 * it reads without color too.
 */
export function Thread({
  label,
  ...input
}: ThreadInput & {
  /** The whole reading: «Salidas: $148.900 de $120.000». */
  label: string;
}) {
  const g = threadGeometry(input);
  const span = (s: { start: number; width: number }) => ({ left: `${s.start}%`, width: `${s.width}%` });
  return (
    <span className="tr-thread" role="img" aria-label={label} data-state={g.state}>
      {g.window && <span data-part="window" style={span(g.window)} />}
      <span data-part="value" style={{ width: `${g.value}%` }} />
      {g.over && <span data-part="over" style={span(g.over)} />}
      {g.target !== null && <span data-part="target" style={{ left: `${g.target}%` }} />}
    </span>
  );
}
