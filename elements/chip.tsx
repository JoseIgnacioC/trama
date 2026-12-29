import { Slot } from "radix-ui";
import type { ReactNode } from "react";
import { CloseIcon } from "../icons";
import type { Native } from "./types";

/** Chip: picks an option, or with `removable` shows a filter that a click removes. */
export function Chip({
  selected = false,
  removable = false,
  asChild,
  children,
  ...props
}: Omit<Native<"button">, "type"> & {
  selected?: boolean;
  removable?: boolean;
  /** Gives its look to the child: a link that filters through the address. */
  asChild?: boolean;
}) {
  const look = { className: "tr-chip", "data-selected": selected || undefined };
  if (asChild) {
    return (
      <Slot.Root {...look} aria-current={selected || undefined} {...props}>
        {children}
      </Slot.Root>
    );
  }
  return (
    <button {...look} type="button" aria-pressed={removable ? undefined : selected} {...props}>
      {removable && <span className="tr-sr">Quitar </span>}
      {children}
      {removable && <CloseIcon aria-hidden />}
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
