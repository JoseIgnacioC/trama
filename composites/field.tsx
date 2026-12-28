"use client";

import { useId, type ReactNode } from "react";
import { Glyph } from "../elements/icons";
import { Input, Textarea } from "../elements/input";
import { Select } from "../elements/select";
import type { Native } from "../elements/types";

type Frame = {
  label: ReactNode;
  help?: ReactNode;
  /** Says what to check, without blaming. It takes the place of `help`. */
  error?: ReactNode;
  /** An action next to the label: «= presupuesto». */
  action?: ReactNode;
};

/** The frame of any control: label, help and error, wired by the ids it hands over. */
export function FieldFrame({
  label,
  help,
  error,
  action,
  id,
  children,
}: Frame & {
  id?: string;
  children: (control: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
}) {
  const own = useId();
  const control = id ?? own;
  const note = error ?? help;
  return (
    <div className="tr-field">
      <div className="tr-field-head">
        <label htmlFor={control}>{label}</label>
        {action}
      </div>
      {children({
        id: control,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": note ? `${control}-note` : undefined,
      })}
      {note && (
        <p id={`${control}-note`} data-error={error ? "" : undefined}>
          {note}
        </p>
      )}
    </div>
  );
}

export function Field({
  label,
  help,
  error,
  action,
  id,
  unit,
  ...props
}: Frame & Native<typeof Input> & { /** «kcal», «kg». */ unit?: string }) {
  return (
    <FieldFrame {...{ label, help, error, action, id }}>
      {(control) => (
        <span className="tr-affix" data-unit={unit ? "" : undefined}>
          <Input {...props} {...control} />
          {unit && <span data-part="unit">{unit}</span>}
        </span>
      )}
    </FieldFrame>
  );
}

export function SelectField({ label, help, error, action, id, ...props }: Frame & Native<typeof Select>) {
  return (
    <FieldFrame {...{ label, help, error, action, id }}>{(control) => <Select {...props} {...control} />}</FieldFrame>
  );
}

export function TextareaField({ label, help, error, action, id, ...props }: Frame & Native<"textarea">) {
  return (
    <FieldFrame {...{ label, help, error, action, id }}>{(control) => <Textarea {...props} {...control} />}</FieldFrame>
  );
}

/** SearchField: the label is only for screen readers. `end` holds the clear button or a spinner. */
export function SearchField({
  label,
  end,
  placeholder,
  ...props
}: Omit<Native<"input">, "type" | "aria-label"> & { label: string; end?: ReactNode }) {
  return (
    <span className="tr-affix" data-lead="" data-end={end ? "" : undefined}>
      <span data-part="lead">
        <Glyph name="search" />
      </span>
      <Input type="text" inputMode="search" enterKeyHint="search" aria-label={label} placeholder={placeholder ?? label} {...props} />
      {end && <span data-part="end">{end}</span>}
    </span>
  );
}
