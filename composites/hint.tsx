"use client";

import { Popover } from "radix-ui";
import { useRef, useState, type ReactNode } from "react";
import { InfoIcon } from "../icons";

/**
 * Hint: how a value came to be, for the few that a word or two cannot explain.
 * Opens with a tap, the keyboard or the pointer over it. Never the only place
 * of something needed to go on. A `dl` inside lines up names and figures.
 */
export function Hint({ label, children }: { /** «Qué significa la diferencia». */ label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  // Opened by the pointer passing over: it closes when it leaves, and never moves the focus
  const passing = useRef(false);
  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        passing.current = false;
        setOpen(next);
      }}
    >
      <Popover.Trigger
        className="tr-hint"
        aria-label={label}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse" || open) return;
          passing.current = true;
          setOpen(true);
        }}
        onPointerLeave={() => {
          if (passing.current) setOpen(false);
        }}
        onClick={(e) => {
          // A click on one already open by passing over keeps it open
          if (!passing.current || !open) return;
          passing.current = false;
          e.preventDefault();
        }}
      >
        <InfoIcon aria-hidden />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className="tr-popover"
          data-hint=""
          aria-label={label}
          side="top"
          sideOffset={6}
          collisionPadding={12}
          onOpenAutoFocus={(e) => passing.current && e.preventDefault()}
          onCloseAutoFocus={(e) => passing.current && e.preventDefault()}
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
