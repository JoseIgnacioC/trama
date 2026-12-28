import type { ReactNode } from "react";
import { Glyph } from "./icons";
import type { Native } from "./types";

/** Chip: picks an option, or with `removable` shows a filter that a click removes. */
export function Chip({
  selected = false,
  removable = false,
  children,
  ...props
}: Omit<Native<"button">, "type"> & { selected?: boolean; removable?: boolean }) {
  return (
    <button
      className="tr-chip"
      type="button"
      aria-pressed={removable ? undefined : selected}
      data-selected={selected || undefined}
      {...props}
    >
      {removable && <span className="tr-sr">Quitar </span>}
      {children}
      {removable && <Glyph name="x" />}
    </button>
  );
}

/** Badge: a short state or origin. It always carries text. */
export function Badge({
  tone = "neutral",
  icon,
  children,
}: {
  tone?: "neutral" | "accent" | "cool" | "warm" | "warning" | "error";
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <span className="tr-badge" data-tone={tone}>
      {icon}
      {children}
    </span>
  );
}
