"use client";

import { AlertDialog, Dialog, DropdownMenu } from "radix-ui";
import { useState, type ReactNode } from "react";
import { Button, IconButton } from "../elements/button";
import { CheckIcon, CloseIcon, MoreIcon } from "../icons";

/** ConfirmDialog: asks with the consequence and confirms with the real verb. */
export function ConfirmDialog({
  trigger,
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
  destructive = true,
}: {
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: ReactNode;
  description: ReactNode;
  /** «Eliminar movimiento», never «Aceptar». */
  confirmLabel: string;
  onConfirm: () => void;
  destructive?: boolean;
}) {
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>}
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="tr-scrim" />
        <AlertDialog.Content className="tr-dialog">
          <AlertDialog.Title>{title}</AlertDialog.Title>
          <AlertDialog.Description>{description}</AlertDialog.Description>
          <div data-part="actions">
            <AlertDialog.Cancel asChild>
              <Button type="button" variant="quiet">
                Cancelar
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action asChild>
              <Button type="button" variant={destructive ? "danger" : "primary"} onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

type Question = Pick<Parameters<typeof ConfirmDialog>[0], "title" | "description" | "confirmLabel" | "destructive" | "onConfirm">;

/** useConfirm: one dialog for a component with several questions. Render `dialog`, call `ask`. */
export function useConfirm() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [open, setOpen] = useState(false);
  return {
    ask(next: Question) {
      setQuestion(next);
      setOpen(true);
    },
    dialog: question && <ConfirmDialog {...question} open={open} onOpenChange={setOpen} />,
  };
}

/**
 * Sheet: rises from the bottom on the phone, a centered dialog on the desktop.
 * With `unsaved`, closing it asks first and a tap outside does nothing.
 */
export function Sheet({
  trigger,
  open,
  onOpenChange,
  title,
  description,
  unsaved,
  wide,
  children,
}: {
  trigger?: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  unsaved?: { title: string; description: string; confirmLabel: string } | false;
  /** For tables and long forms on the desktop. */
  wide?: boolean;
  children: ReactNode;
}) {
  const [asking, setAsking] = useState(false);
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next && unsaved) setAsking(true);
        else onOpenChange(next);
      }}
    >
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="tr-scrim" />
        <Dialog.Content
          className="tr-sheet"
          data-wide={wide || undefined}
          {...(description ? {} : { "aria-describedby": undefined })}
          onInteractOutside={(e) => unsaved && e.preventDefault()}
        >
          <div data-part="head">
            <div>
              <Dialog.Title>{title}</Dialog.Title>
              {description && <Dialog.Description>{description}</Dialog.Description>}
            </div>
            <Dialog.Close asChild>
              <IconButton label="Cerrar">
                <CloseIcon aria-hidden />
              </IconButton>
            </Dialog.Close>
          </div>
          <div data-part="body">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
      {unsaved && (
        <ConfirmDialog {...unsaved} open={asking} onOpenChange={setAsking} onConfirm={() => onOpenChange(false)} />
      )}
    </Dialog.Root>
  );
}

export type MenuAction = {
  label: ReactNode;
  onSelect: () => void;
  icon?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  /** Marks the current one, in a menu that switches between options. */
  current?: boolean;
};

/** Menu: extra actions. Destructive ones always go last, apart. */
export function Menu({
  label,
  actions,
  trigger,
  heading,
  align = "end",
}: {
  /** Accessible name of the default ⋯ trigger: «Más acciones de Feria». */
  label: string;
  actions: readonly MenuAction[];
  /** Another trigger than ⋯. */
  trigger?: ReactNode;
  heading?: ReactNode;
  align?: "start" | "end";
}) {
  const item = (a: MenuAction, i: number) => (
    <DropdownMenu.Item
      key={i}
      className="tr-menu-item"
      data-destructive={a.destructive || undefined}
      aria-current={a.current || undefined}
      disabled={a.disabled}
      onSelect={a.onSelect}
    >
      {a.icon}
      <span>{a.label}</span>
      {a.current && <CheckIcon aria-hidden />}
    </DropdownMenu.Item>
  );
  const regular = actions.filter((a) => !a.destructive);
  const destructive = actions.filter((a) => a.destructive);
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        {trigger ?? (
          <IconButton label={label}>
            <MoreIcon aria-hidden />
          </IconButton>
        )}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="tr-popover" data-menu="" align={align} sideOffset={6} collisionPadding={12}>
          {heading && <DropdownMenu.Label className="tr-note">{heading}</DropdownMenu.Label>}
          {regular.map(item)}
          {regular.length > 0 && destructive.length > 0 && <DropdownMenu.Separator className="tr-divider" />}
          {destructive.map(item)}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
