"use client";

import { Checkbox as CheckboxPrimitive, RadioGroup as RadioPrimitive, Switch as SwitchPrimitive } from "radix-ui";
import { useId, type ReactNode } from "react";
import { CheckIcon } from "../icons";
import type { Native } from "./types";

type Labelled = { label: ReactNode };

/** Switch: applies right away. With `name` it travels in the form, like a checkbox. */
export function Switch({ label, id, ...props }: Native<typeof SwitchPrimitive.Root> & Labelled) {
  const own = useId();
  return (
    <span className="tr-option">
      <SwitchPrimitive.Root id={id ?? own} className="tr-switch" {...props}>
        <SwitchPrimitive.Thumb />
      </SwitchPrimitive.Root>
      <label htmlFor={id ?? own}>{label}</label>
    </span>
  );
}

export function Checkbox({ label, id, ...props }: Native<typeof CheckboxPrimitive.Root> & Labelled) {
  const own = useId();
  return (
    <span className="tr-option">
      <CheckboxPrimitive.Root id={id ?? own} className="tr-box" {...props}>
        <CheckboxPrimitive.Indicator>
          <CheckIcon aria-hidden />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      <label htmlFor={id ?? own}>{label}</label>
    </span>
  );
}

export function RadioGroup({
  label,
  options,
  ...props
}: Omit<Native<typeof RadioPrimitive.Root>, "children"> & {
  /** Accessible name of the group. */
  label: string;
  options: readonly { value: string; label: ReactNode; disabled?: boolean }[];
}) {
  const base = useId();
  return (
    <RadioPrimitive.Root className="tr-radio-group" aria-label={label} {...props}>
      {options.map((o) => (
        <span className="tr-option" key={o.value}>
          <RadioPrimitive.Item id={`${base}-${o.value}`} value={o.value} disabled={o.disabled} className="tr-box">
            <RadioPrimitive.Indicator />
          </RadioPrimitive.Item>
          <label htmlFor={`${base}-${o.value}`}>{o.label}</label>
        </span>
      ))}
    </RadioPrimitive.Root>
  );
}
