"use client";

import { ToggleGroup } from "radix-ui";
import { useState, type ReactNode } from "react";
import { Button } from "../elements/button";
import { Chip } from "../elements/chip";
import { Figure } from "../elements/figure";

/** SegmentedControl: 2 to 4 short options, one always on. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  label,
}: {
  options: readonly { value: T; label: ReactNode }[];
  value: T;
  onValueChange: (value: T) => void;
  /** Accessible name of the group. */
  label: string;
}) {
  return (
    <ToggleGroup.Root
      type="single"
      className="tr-segmented"
      aria-label={label}
      value={value}
      onValueChange={(v) => v && onValueChange(v as T)}
    >
      {options.map((o) => (
        <ToggleGroup.Item key={o.value} value={o.value}>
          {o.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}

/** ChipGroup: one of a few options whose names vary in length, so they wrap. */
export function ChipGroup<T extends string>({
  options,
  value,
  onValueChange,
  label,
  hideLabel,
}: {
  options: readonly { value: T; label: ReactNode }[];
  value: T | null;
  onValueChange: (value: T) => void;
  label: string;
  /** The label stays only for screen readers. */
  hideLabel?: boolean;
}) {
  return (
    <div className="tr-chips" role="group" aria-label={label}>
      {!hideLabel && <span data-part="label">{label}</span>}
      {options.map((o) => (
        <Chip key={o.value} selected={o.value === value} onClick={() => onValueChange(o.value)}>
          {o.label}
        </Chip>
      ))}
    </div>
  );
}

/** Stepper: ± in steps. */
export function Stepper({
  value,
  defaultValue = 0,
  onValueChange,
  step = 1,
  min = 0,
  max = Number.POSITIVE_INFINITY,
  label,
  unit,
  format = String,
}: {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
  label: string;
  unit?: string;
  format?: (value: number) => string;
}) {
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  function change(delta: number) {
    const next = Math.min(max, Math.max(min, current + delta));
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  }
  return (
    <div className="tr-stepper" role="group" aria-label={label}>
      <Button type="button" variant="secondary" onClick={() => change(-step)} disabled={current <= min} aria-label={`Restar ${format(step)}`}>
        −{format(step)}
      </Button>
      <output aria-live="polite">
        <Figure size="xl">{format(current)}</Figure>
        {unit && <span>{unit}</span>}
      </output>
      <Button type="button" variant="secondary" onClick={() => change(step)} disabled={current >= max} aria-label={`Sumar ${format(step)}`}>
        +{format(step)}
      </Button>
    </div>
  );
}
