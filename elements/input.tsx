import { Glyph } from "./icons";
import type { Native } from "./types";

/** Input without a label; inside a form, use it through a labelled field. */
export function Input({ numeric, inputMode, ...props }: Native<"input"> & { /** Tabular digits and the decimal keyboard. */ numeric?: boolean }) {
  return (
    <input
      className="tr-input"
      data-numeric={numeric || undefined}
      inputMode={inputMode ?? (numeric ? "decimal" : undefined)}
      {...props}
    />
  );
}

/** Select: the native one, so it keeps the phone's picker and works with FormData. */
export function Select({ children, ...props }: Native<"select">) {
  return (
    <span className="tr-select">
      <select className="tr-input" {...props}>
        {children}
      </select>
      <Glyph name="chevronDown" />
    </span>
  );
}

export function Textarea(props: Native<"textarea">) {
  return <textarea className="tr-input" {...props} />;
}
