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

export function Spinner() {
  return <span className="tr-spinner" aria-hidden />;
}
