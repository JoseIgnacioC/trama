import type { ReactNode } from "react";

export function StatusDot({ status, children }: { status: "ok" | "pending" | "offline" | "error"; children: ReactNode }) {
  return (
    <span className="tr-status" data-status={status}>
      <span aria-hidden />
      {children}
    </span>
  );
}

/** Skeleton: `width` and `height` are CSS lengths of what it stands for. */
export function Skeleton({ width = "100%", height }: { width?: string; height?: string }) {
  return <span className="tr-skeleton" aria-hidden style={{ width, height }} />;
}

/** Progress of a job (an import), between 0 and 1; without a value, only that it is under way. */
export function Progress({ value, label }: { value?: number; label: string }) {
  const pct = value === undefined ? undefined : Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div className="tr-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      <span style={pct === undefined ? undefined : { width: `${pct}%` }} />
    </div>
  );
}

export function Spinner() {
  return <span className="tr-spinner" aria-hidden />;
}
