import type { Native } from "./types";

/** Input without a label; inside a form, use it through a labelled field. */
export function Input({
  numeric,
  hero,
  inputMode,
  ...props
}: Native<"input"> & {
  /** Tabular digits and the decimal keyboard. */
  numeric?: boolean;
  /** The one figure a form is about, large and centered. It needs an `aria-label`. */
  hero?: boolean;
}) {
  return (
    <input
      className="tr-input"
      data-numeric={numeric || hero || undefined}
      data-hero={hero || undefined}
      inputMode={inputMode ?? (numeric ? "decimal" : undefined)}
      {...props}
    />
  );
}

export function Textarea(props: Native<"textarea">) {
  return <textarea className="tr-input" {...props} />;
}
