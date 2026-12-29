"use client";

import { Popover } from "radix-ui";
import { useState, type ReactNode } from "react";
import { Button, IconButton } from "../elements/button";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, type Icon } from "../icons";
import type { LinkComponent } from "./link";

type Step = {
  label: string;
  onSelect?: () => void;
  /** Moves through the address instead, with the app's `link`. */
  href?: string;
  disabled?: boolean;
};

function StepButton({ step, icon: StepIcon, link: Link }: { step: Step; icon: Icon; link: LinkComponent }) {
  if (step.href && !step.disabled) {
    return (
      <Link href={step.href} className="tr-button" data-icon="" data-variant="quiet" aria-label={step.label} title={step.label}>
        <StepIcon aria-hidden />
      </Link>
    );
  }
  return (
    <IconButton label={step.label} onClick={step.onSelect} disabled={step.disabled}>
      <StepIcon aria-hidden />
    </IconButton>
  );
}

/** PeriodNavigator: the day, week, month or year being shown, and how to move. */
export function PeriodNavigator({
  label,
  previous,
  next,
  reset,
  onPick,
  picker,
  pending,
  link: Link = "a",
}: {
  label: ReactNode;
  previous: Step;
  next: Step;
  /** Back to the current period, when another one is shown. */
  reset?: Step;
  /** The label opens a native picker, … */
  onPick?: () => void;
  /** … a list of its own, or nothing when neither is given. */
  picker?: (close: () => void) => ReactNode;
  pending?: boolean;
  link?: LinkComponent;
}) {
  const [open, setOpen] = useState(false);
  const current = !picker && !onPick ? (
    <span data-part="current">
      <span aria-live="polite">{label}</span>
    </span>
  ) : (
    <button type="button" data-part="current" onClick={picker ? undefined : onPick}>
      <CalendarIcon aria-hidden />
      <span aria-live="polite">{label}</span>
    </button>
  );
  return (
    <div className="tr-period" data-pending={pending || undefined}>
      <StepButton step={previous} icon={ChevronLeftIcon} link={Link} />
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
      {reset &&
        (reset.href ? (
          <Link href={reset.href} className="tr-button" data-variant="secondary">
            {reset.label}
          </Link>
        ) : (
          <Button type="button" variant="secondary" onClick={reset.onSelect}>
            {reset.label}
          </Button>
        ))}
      <StepButton step={next} icon={ChevronRightIcon} link={Link} />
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
