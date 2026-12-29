import { Slot } from "radix-ui";
import type { ReactNode } from "react";
import { Spinner } from "./feedback";
import type { Native } from "./types";

type Variant = "primary" | "secondary" | "quiet" | "danger";

/**
 * Button. The label is the real verb: «Guardar comida», never «Enviar». Like
 * the native one, inside a form it submits unless `type="button"`.
 */
export function Button({
  variant = "primary",
  block,
  compact,
  loading,
  disabled,
  asChild,
  children,
  ...props
}: Native<"button"> & {
  variant?: Variant;
  /** Takes the whole width. */
  block?: boolean;
  /** Smaller: an action inside a card or a row, not the one of the screen. */
  compact?: boolean;
  /** Shows the spinner and blocks the button. */
  loading?: boolean;
  /** Gives its look to the child: a link of the app's router. */
  asChild?: boolean;
}) {
  const look = { className: "tr-button", "data-variant": variant, "data-block": block || undefined, "data-compact": compact || undefined };
  if (asChild) {
    return (
      <Slot.Root {...look} {...props}>
        {children}
      </Slot.Root>
    );
  }
  return (
    <button {...look} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading && <Spinner />}
      {children}
    </button>
  );
}

/** IconButton: an icon alone, so its label is required. */
export function IconButton({
  label,
  variant = "quiet",
  compact,
  type = "button",
  children,
  ...props
}: Omit<Native<"button">, "aria-label" | "children"> & {
  label: string;
  variant?: "quiet" | "primary";
  /** For rows: smaller with a mouse, still 44 px to the touch. */
  compact?: boolean;
  /** The icon. */
  children: ReactNode;
}) {
  return (
    <button className="tr-button" data-icon="" data-variant={variant} data-compact={compact || undefined} type={type} aria-label={label} title={label} {...props}>
      {children}
    </button>
  );
}
