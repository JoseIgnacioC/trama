import type { ReactNode } from "react";
import type { Tone } from "./types";

/** A number, already formatted by the app («$1.284.500», «78,4»), in tabular digits. */
export function Figure({
  children,
  size = "sm",
  tone = "neutral",
  unit,
}: {
  children: ReactNode;
  /** sm takes the size of the text around it. */
  size?: "sm" | "md" | "lg" | "xl";
  tone?: Tone;
  /** «kcal», «kg». */
  unit?: string;
}) {
  return (
    <span className="tr-figure" data-size={size} data-tone={tone}>
      {children}
      {unit && <small> {unit}</small>}
    </span>
  );
}
