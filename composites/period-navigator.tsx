"use client";

import { Popover } from "radix-ui";
import { useState, type ReactNode } from "react";
import { Button, IconButton } from "../elements/button";
import { Glyph } from "../elements/icons";

type Step = { label: string; onSelect: () => void; disabled?: boolean };

/** PeriodNavigator: the day, week, month or year being shown, and how to move. */
export function PeriodNavigator({
  label,
  previous,
  next,
  reset,
  onPick,
  picker,
  pending,
}: {
  label: ReactNode;
  previous: Step;
  next: Step;
  /** Back to the current period, when another one is shown. */
  reset?: Step;
  /** The label opens a native picker… */
  onPick?: () => void;
  /** …or a list of its own. */
  picker?: (close: () => void) => ReactNode;
  pending?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const current = (
    <button type="button" data-part="current" onClick={picker ? undefined : onPick}>
      <Glyph name="calendar" />
      <span aria-live="polite">{label}</span>
    </button>
  );
  return (
    <div className="tr-period" data-pending={pending || undefined}>
      <IconButton label={previous.label} onClick={previous.onSelect} disabled={previous.disabled}>
        <Glyph name="chevronLeft" />
      </IconButton>
      {picker ? (
        <Popover.Root open={open} onOpenChange={setOpen}>
          <Popover.Trigger asChild>{current}</Popover.Trigger>
          <Popover.Portal>
            <Popover.Content className="tr-popover" data-menu="" sideOffset={6} collisionPadding={12}>
              {picker(() => setOpen(false))}
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      ) : (
        current
      )}
      {reset && (
        <Button type="button" variant="secondary" onClick={reset.onSelect}>
          {reset.label}
        </Button>
      )}
      <IconButton label={next.label} onClick={next.onSelect} disabled={next.disabled}>
        <Glyph name="chevronRight" />
      </IconButton>
    </div>
  );
}

/** An option of the picker. */
export function PeriodOption({ children, current, end, onSelect }: { children: ReactNode; current?: boolean; end?: ReactNode; onSelect: () => void }) {
  return (
    <button type="button" className="tr-menu-item" aria-current={current || undefined} onClick={onSelect}>
      <span>{children}</span>
      {end}
    </button>
  );
}
