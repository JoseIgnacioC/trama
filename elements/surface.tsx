import type { CSSProperties } from "react";
import type { Native } from "./types";

/** Surface: the card. `flush` drops the padding, for lists that reach the edge. */
export function Surface({ flush, ...props }: Native<"div"> & { flush?: boolean }) {
  return <div className="tr-surface" data-flush={flush || undefined} {...props} />;
}

/** Avatar: the initials of a person. With `color` (any CSS color) they read on a soft disc of it. */
export function Avatar({ initials, name, color, size = "md" }: { initials: string; name: string; color?: string | null; size?: "sm" | "md" }) {
  return (
    <span
      className="tr-avatar"
      role="img"
      aria-label={name}
      title={name}
      data-size={size}
      data-colored={color ? "" : undefined}
      style={color ? ({ "--tr-avatar": color } as CSSProperties) : undefined}
    >
      {initials}
    </span>
  );
}

export function Divider() {
  return <hr className="tr-divider" />;
}
