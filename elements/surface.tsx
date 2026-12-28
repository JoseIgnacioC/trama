import type { Native } from "./types";

/** Surface: the card. `flush` drops the padding, for lists that reach the edge. */
export function Surface({ flush, ...props }: Native<"div"> & { flush?: boolean }) {
  return <div className="tr-surface" data-flush={flush || undefined} {...props} />;
}

export function Avatar({ initials, name }: { initials: string; name: string }) {
  return (
    <span className="tr-avatar" role="img" aria-label={name}>
      {initials}
    </span>
  );
}

export function Divider() {
  return <hr className="tr-divider" />;
}
