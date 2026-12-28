export type ThreadInput =
  /** limit: going over matters (a budget). goal: reaching it matters (savings, protein). */
  | { kind: "limit" | "goal"; value: number; target: number }
  /** window: staying inside matters (the calories of the day). */
  | { kind: "window"; value: number; from: number; to: number };

export type ThreadGeometry = {
  state: "under" | "met" | "over";
  /** Percentages of the width. */
  value: number;
  over: { start: number; width: number } | null;
  window: { start: number; width: number } | null;
  target: number | null;
};

/**
 * The target sits at the same place in every row (87 %) until the value runs
 * past the end; then the scale grows with it. Negative values draw as zero.
 */
export function threadGeometry(input: ThreadInput): ThreadGeometry {
  const value = Math.max(0, input.value);
  const top = Math.max(0, input.kind === "window" ? input.to : input.target);
  const max = Math.max(top * 1.15, value * 1.02) || 1;
  const pct = (n: number) => (n / max) * 100;

  const over = input.kind !== "goal" && value > top;
  const met =
    input.kind === "goal"
      ? top > 0 && value >= top
      : input.kind === "window" && value >= input.from && value <= top;

  return {
    state: over ? "over" : met ? "met" : "under",
    value: pct(over ? top : value),
    over: over ? { start: pct(top), width: pct(value - top) } : null,
    window: input.kind === "window" ? { start: pct(input.from), width: pct(top - input.from) } : null,
    target: input.kind === "window" ? null : pct(top),
  };
}
