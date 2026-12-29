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

/** Level: where something falls on a scale of named steps, from worst to best. The name is always written. */
export function Level({
  steps,
  value,
  tone = "neutral",
}: {
  steps: readonly string[];
  /** One of the steps. */
  value: string;
  tone?: "neutral" | "cool" | "warning" | "error";
}) {
  const at = steps.indexOf(value);
  return (
    <span className="tr-level" data-tone={tone}>
      <span aria-hidden>
        {steps.map((step, i) => (
          <span key={step} data-on={i <= at || undefined} />
        ))}
      </span>
      {value}
      <span className="tr-sr">
        , nivel {at + 1} de {steps.length}
      </span>
    </span>
  );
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
